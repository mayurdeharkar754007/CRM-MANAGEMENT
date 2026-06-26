const cron = require('node-cron');
const Lead = require('./models/Lead');
const nodemailer = require('nodemailer');

const initCronJobs = () => {
  // Run every day at 9:00 AM (using * * * * * for testing: runs every minute if you want to test, but let's use 0 9 * * * for production)
  cron.schedule('0 9 * * *', async () => {
    console.log('Running daily cron job for lead follow-ups...');
    try {
      // Find leads that have been in "Contacted" for more than 3 days
      const threeDaysAgo = new Date();
      threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

      const staleLeads = await Lead.find({
        status: 'Contacted',
        updatedAt: { $lte: threeDaysAgo }
      });

      if (staleLeads.length > 0) {
        console.log(`Found ${staleLeads.length} stale leads. Sending automated follow-ups.`);
        
        // Mock email setup
        let testAccount = await nodemailer.createTestAccount();
        let transporter = nodemailer.createTransport({
          host: "smtp.ethereal.email",
          port: 587,
          secure: false,
          auth: {
            user: testAccount.user,
            pass: testAccount.pass,
          },
        });

        for (const lead of staleLeads) {
          let info = await transporter.sendMail({
            from: '"Smart CRM Automation" <admin@smartcrm.com>',
            to: lead.email,
            subject: "Checking in!",
            text: `Hi ${lead.fullName},\n\nJust wanted to follow up and see if you had any more questions about our services. Let us know!\n\nBest,\nSmart CRM Bot`
          });
          console.log(`Email sent to ${lead.email}: ${nodemailer.getTestMessageUrl(info)}`);
        }
      } else {
        console.log('No stale leads to follow up with.');
      }
    } catch (err) {
      console.error('Cron Job Error:', err);
    }
  });
};

module.exports = initCronJobs;
