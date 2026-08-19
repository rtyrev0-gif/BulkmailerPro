const connectDB=require('./_lib/db');
module.exports=async(req,res)=>{try{await connectDB();res.json({ok:true,service:'BulkMailerPro',database:'connected'});}catch(e){res.status(500).json({ok:false,error:e.message});}};
