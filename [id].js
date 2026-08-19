const connectDB=require('../_lib/db');
const {Campaign,EmailJob}=require('../_lib/models');
module.exports=async(req,res)=>{
  if(req.method!=='GET') return res.status(405).json({error:'Method not allowed'});
  try{await connectDB();const id=req.query.id;const campaign=await Campaign.findById(id).lean();if(!campaign)return res.status(404).json({error:'Campaign not found'});
    const [pending,processing,sent,failed]=await Promise.all(['pending','processing','sent','failed'].map(s=>EmailJob.countDocuments({campaignId:id,status:s})));
    if(pending===0&&processing===0&&campaign.status==='sending') await Campaign.findByIdAndUpdate(id,{status:failed?'failed':'completed',completedAt:new Date()});
    res.json({campaign,queue:{pending,processing,sent,failed}});
  }catch(e){res.status(500).json({error:e.message});}
};
