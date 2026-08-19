const mongoose = require('mongoose');
const Campaign = mongoose.models.Campaign || mongoose.model('Campaign', new mongoose.Schema({
  name: String, subject: {type:String,required:true}, message: {type:String,required:true}, fromName:String,
  status:{type:String,enum:['queued','sending','completed','failed','stopped'],default:'queued'},
  total:{type:Number,default:0}, sent:{type:Number,default:0}, failed:{type:Number,default:0},
  createdAt:{type:Date,default:Date.now}, startedAt:Date, completedAt:Date
}));
const Recipient = mongoose.models.Recipient || mongoose.model('Recipient', new mongoose.Schema({
  campaignId:{type:mongoose.Schema.Types.ObjectId,ref:'Campaign',index:true}, email:{type:String,required:true,index:true}, name:String,
  status:{type:String,enum:['pending','processing','sent','failed'],default:'pending',index:true}, attempts:{type:Number,default:0}, lastError:String, sentAt:Date
}));
const Sender = mongoose.models.Sender || mongoose.model('Sender', new mongoose.Schema({
  label:String,email:{type:String,required:true},host:{type:String,required:true},port:{type:Number,default:587},secure:{type:Boolean,default:false},
  active:{type:Boolean,default:true},dailyLimit:{type:Number,default:500},usedToday:{type:Number,default:0},passwordEncrypted:String,apiKeyEncrypted:String,type:String
}));
const EmailJob = mongoose.models.EmailJob || mongoose.model('EmailJob', new mongoose.Schema({
  campaignId:{type:mongoose.Schema.Types.ObjectId,ref:'Campaign',index:true},recipientId:{type:mongoose.Schema.Types.ObjectId,ref:'Recipient',index:true},senderId:{type:mongoose.Schema.Types.ObjectId,ref:'Sender'},
  status:{type:String,enum:['pending','processing','sent','failed'],default:'pending',index:true},attempts:{type:Number,default:0},error:String,createdAt:{type:Date,default:Date.now},startedAt:Date,completedAt:Date
}));
module.exports={Campaign,Recipient,Sender,EmailJob};
