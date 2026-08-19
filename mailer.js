const nodemailer=require('nodemailer');
function createTransport(sender,password){return nodemailer.createTransport({host:sender.host,port:sender.port,secure:sender.secure,auth:{user:sender.email,pass:password}});}
async function sendEmail(sender,password,recipient,subject,message,fromName){const t=createTransport(sender,password);const s=String(subject).replace(/{name}/gi,recipient.name||'').replace(/{email}/gi,recipient.email);const m=String(message).replace(/{name}/gi,recipient.name||'').replace(/{email}/gi,recipient.email).replace(/{from}/gi,fromName||sender.email);return t.sendMail({from:`"${fromName||sender.email}" <${sender.email}>`,to:recipient.email,subject:s,text:m});}
module.exports={createTransport,sendEmail};
