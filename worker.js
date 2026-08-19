require('dotenv').config();
const connectDB=require('./db');
const {Campaign,Recipient,Sender,EmailJob}=require('./models');
const {decrypt}=require('../api/_lib/crypto');
const {sendEmail}=require('./services/mailer');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function processOne(){const job=await EmailJob.findOneAndUpdate({status:'pending'},{$set:{status:'processing',startedAt:new Date()},$inc:{attempts:1}},{new:true,sort:{createdAt:1}});if(!job)return false;try{const [r,s,c]=await Promise.all([Recipient.findById(job.recipientId),Sender.findById(job.senderId),Campaign.findById(job.campaignId)]);if(!r||!s||!c)throw new Error('Required record missing');await Recipient.findByIdAndUpdate(r._id,{status:'processing'});await sendEmail(s,decrypt(s.passwordEncrypted),r,c.subject,c.message,c.fromName);await EmailJob.findByIdAndUpdate(job._id,{status:'sent',completedAt:new Date(),error:null});await Recipient.findByIdAndUpdate(r._id,{status:'sent',sentAt:new Date(),lastError:null});await Campaign.findByIdAndUpdate(c._id,{$inc:{sent:1}});return true;}catch(e){await EmailJob.findByIdAndUpdate(job._id,{status:'failed',error:e.message,completedAt:new Date()});await Recipient.findByIdAndUpdate(job.recipientId,{status:'failed',lastError:e.message});await Campaign.findByIdAndUpdate(job.campaignId,{$inc:{failed:1}});return true;}}
async function main(){await connectDB();console.log('BulkMailerPro worker started');while(true){if(!(await processOne()))await sleep(500);}}
main().catch(e=>{console.error(e);process.exit(1);});
