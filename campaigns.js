const connectDB = require('./_lib/db');
const {Campaign,Recipient,Sender,EmailJob}=require('./_lib/models');
const {encrypt}=require('./_lib/crypto');
module.exports = async (req,res)=>{
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  try{
    await connectDB();
    const {name,subject,message,fromName,recipients,senders}=req.body||{};
    if(!subject||!message) return res.status(400).json({error:'Subject and message are required'});
    if(!Array.isArray(recipients)||!recipients.length) return res.status(400).json({error:'Recipients are required'});
    if(!Array.isArray(senders)||!senders.length) return res.status(400).json({error:'At least one sender is required'});
    const cleanRecipients=recipients.map(r=>({email:String(r.email||'').trim().toLowerCase(),name:String(r.name||'').trim()})).filter(r=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email));
    if(!cleanRecipients.length) return res.status(400).json({error:'No valid recipients'});
    const campaign=await Campaign.create({name:name||'Campaign',subject,message,fromName,total:cleanRecipients.length,status:'queued'});
    const senderDocs=[];
    for(const s of senders.filter(x=>x&&x.active!==false)){
      if(!s.email||!s.smtpHost) continue;
      senderDocs.push(await Sender.create({label:s.label||s.email,email:s.email,host:s.smtpHost,port:Number(s.smtpPort)||587,secure:Boolean(s.secure),active:true,dailyLimit:Number(s.limit)||500,usedToday:Number(s.used)||0,passwordEncrypted:encrypt(s.password||''),apiKeyEncrypted:encrypt(s.apiKey||''),type:s.type||'smtp'}));
    }
    if(!senderDocs.length){await Campaign.findByIdAndDelete(campaign._id);return res.status(400).json({error:'No usable sender configuration'});}
    const created=await Recipient.insertMany(cleanRecipients.map(r=>({...r,campaignId:campaign._id})));
    await EmailJob.insertMany(created.map((r,i)=>({campaignId:campaign._id,recipientId:r._id,senderId:senderDocs[i%senderDocs.length]._id})));
    await Campaign.findByIdAndUpdate(campaign._id,{status:'sending',startedAt:new Date()});
    res.json({ok:true,campaignId:String(campaign._id),queued:created.length});
  }catch(e){console.error(e);res.status(500).json({error:e.message});}
};
