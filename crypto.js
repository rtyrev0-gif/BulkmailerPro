const crypto = require('crypto');
function key() { if(!process.env.APP_SECRET || process.env.APP_SECRET.length < 32) throw new Error('APP_SECRET must be at least 32 characters'); return crypto.createHash('sha256').update(process.env.APP_SECRET).digest(); }
function encrypt(value) { if(!value) return ''; const iv=crypto.randomBytes(12); const cipher=crypto.createCipheriv('aes-256-gcm',key(),iv); const data=Buffer.concat([cipher.update(String(value),'utf8'),cipher.final()]); return [iv.toString('base64'),cipher.getAuthTag().toString('base64'),data.toString('base64')].join('.'); }
function decrypt(value) { if(!value) return ''; const [ivB,tagB,dataB]=String(value).split('.'); const decipher=crypto.createDecipheriv('aes-256-gcm',key(),Buffer.from(ivB,'base64')); decipher.setAuthTag(Buffer.from(tagB,'base64')); return Buffer.concat([decipher.update(Buffer.from(dataB,'base64')),decipher.final()]).toString('utf8'); }
module.exports={encrypt,decrypt};
