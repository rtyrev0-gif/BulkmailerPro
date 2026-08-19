BULKMAILER PRO v3.0.0
=====================

This package preserves the original BulkMailer Pro dashboard and frontend files while adding a MongoDB-backed campaign queue and a persistent SMTP worker.

WHAT IS INCLUDED
----------------
- Original index.html dashboard
- Original css/style.css
- Original js/app.js UI/features
- MongoDB API routes under api/
- MongoDB models
- Encrypted sender credentials at rest
- Persistent email worker under server/worker.js
- SMTP service using Nodemailer
- Vercel configuration
- .env.example
- .gitignore
- DEPLOYMENT.txt
- package.json/package-lock.json

IMPORTANT SECURITY
------------------
The original ZIP contained .env.txt with a MongoDB credential. That credential is NOT included in this rebuilt package. Rotate the old MongoDB password before deployment.

INSTALL
-------
1. Extract this folder.
2. Copy .env.example to .env.
3. Set MONGO_URI.
4. Set APP_SECRET to a random value of at least 32 characters.
5. Run: npm install
6. Run: npm start
7. Open: http://localhost:3001
8. Test: http://localhost:3001/api/health

VERCEL
------
Add MONGO_URI and APP_SECRET to Vercel Environment Variables and deploy.
The dashboard/API can run on Vercel.

WORKER
------
The continuous email worker should run on a VPS or persistent worker service, not as an infinite loop in a Vercel request.
Run:
    npm install
    npm run worker

For PM2:
    npm install -g pm2
    pm2 start server/worker.js --name bulkmailer-worker
    pm2 save

EMAIL SENDING
-------------
The existing Send Campaign dashboard is retained. Its campaign is now queued through /api/campaigns and the worker processes the MongoDB EmailJob records using the configured SMTP sender.

Use only sender accounts you control/are authorized to use and recipients you are permitted to contact. Follow provider limits and applicable email rules.

NOT INCLUDED
------------
- Real MongoDB credentials
- SMTP passwords
- API keys
- node_modules from the original project

Install dependencies with npm install. This avoids platform-specific dependency problems and keeps secrets out of the repository.
