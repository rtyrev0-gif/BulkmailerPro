require('dotenv').config();
const express=require('express');const cors=require('cors');const path=require('path');
const app=express();app.use(cors({origin:process.env.FRONTEND_URL||true}));app.use(express.json({limit:'10mb'}));
app.use('/api/health',require('../api/health'));app.use('/api/campaigns',require('../api/campaigns'));
app.use(express.static(path.join(__dirname,'..')));
const port=process.env.PORT||3001;app.listen(port,()=>console.log(`BulkMailerPro API on ${port}`));
