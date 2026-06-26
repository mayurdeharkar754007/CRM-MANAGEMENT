const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const auth = require('../middleware/authMiddleware');
const Lead = require('../models/Lead');

// @route   POST api/features/send-email
// @desc    Send an email via Nodemailer
router.post('/send-email', auth, async (req, res) => {
  const { to, subject, text } = req.body;
  
  try {
    // Note: In production, configure exact SMTP credentials via environment variables
    // This uses a test account setup for demonstration.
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

    let info = await transporter.sendMail({
      from: '"Smart CRM" <admin@smartcrm.com>',
      to: to,
      subject: subject,
      text: text,
    });

    res.json({ msg: 'Email sent successfully', preview: nodemailer.getTestMessageUrl(info) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to send email' });
  }
});

const { OpenAI } = require('openai');

const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

// @route   POST api/features/ai-score
// @desc    Generate an AI score for a lead
router.post('/ai-score', auth, async (req, res) => {
  const { leadData } = req.body;
  
  if (openai) {
    try {
      const prompt = `Analyze this sales lead and provide a conversion probability score from 0-100, and a 1-sentence prediction. 
      Lead data: Industry: ${leadData.industry}, Budget: $${leadData.budget}, Priority: ${leadData.priority}, Status: ${leadData.status}.
      Return ONLY a JSON object: {"score": 85, "prediction": "Strong budget and high priority indicates..."}`;
      
      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
      });
      
      const content = response.choices[0].message.content;
      try {
        const parsed = JSON.parse(content);
        return res.json({ aiScore: parsed.score, prediction: parsed.prediction });
      } catch (e) {
        // Fallback if parsing fails
      }
    } catch (error) {
      console.error("OpenAI Error:", error);
    }
  }

  // Fallback to mock logic if OpenAI is not configured or fails
  let score = 50;
  if (leadData.budget > 10000) score += 20;
  if (leadData.priority === 'High') score += 20;
  if (leadData.status === 'Contacted') score += 10;
  
  res.json({ aiScore: score, prediction: score > 75 ? 'Highly likely to convert' : 'Needs nurturing' });
});

// @route   GET api/features/ai-forecast
// @desc    Generate a predictive revenue forecast cone
router.get('/ai-forecast', auth, async (req, res) => {
  try {
    const leads = await Lead.find({});
    
    // Base historical data (in a real app, group by createdAt month)
    const chartData = [
      { name: 'Jan', revenue: 4000 },
      { name: 'Feb', revenue: 3000 },
      { name: 'Mar', revenue: 2000 },
      { name: 'Apr', revenue: 2780 },
      { name: 'May', revenue: 1890 },
      { name: 'Jun', revenue: 2390 },
      { name: 'Jul', revenue: 3490 },
    ];

    const activePipeline = leads.filter(l => l.status !== 'Won').reduce((acc, l) => acc + (l.budget || 0), 0);
    const wonRevenue = leads.filter(l => l.status === 'Won').reduce((acc, l) => acc + (l.budget || 0), 0);
    
    // Simulate AI projecting 3 months ahead based on pipeline velocity
    // Month 1 projection
    const augBase = 3490 + (activePipeline * 0.1);
    chartData.push({ 
      name: 'Aug', 
      revenue: null, 
      projected: Math.round(augBase), 
      lowerBound: Math.round(augBase * 0.8), 
      upperBound: Math.round(augBase * 1.2) 
    });

    // Month 2 projection
    const sepBase = augBase + (activePipeline * 0.15);
    chartData.push({ 
      name: 'Sep', 
      revenue: null, 
      projected: Math.round(sepBase), 
      lowerBound: Math.round(sepBase * 0.75), 
      upperBound: Math.round(sepBase * 1.3) 
    });

    // Month 3 projection
    const octBase = sepBase + (activePipeline * 0.2);
    chartData.push({ 
      name: 'Oct', 
      revenue: null, 
      projected: Math.round(octBase), 
      lowerBound: Math.round(octBase * 0.7), 
      upperBound: Math.round(octBase * 1.4) 
    });

    res.json(chartData);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error generating forecast' });
  }
});

// @route   GET api/features/metrics
// @desc    Get dashboard metrics based on actual leads
router.get('/metrics', auth, async (req, res) => {
  try {
    const leads = await Lead.find({});
    
    const totalLeads = leads.length;
    const activePipeline = leads.filter(l => l.status !== 'Won' && l.status !== 'Lost').reduce((acc, l) => acc + (l.budget || 0), 0);
    const wonRevenue = leads.filter(l => l.status === 'Won').reduce((acc, l) => acc + (l.budget || 0), 0);
    const conversionRate = totalLeads === 0 ? 0 : Math.round((leads.filter(l => l.status === 'Won').length / totalLeads) * 100);

    res.json({
      activePipeline,
      wonRevenue,
      conversionRate,
      totalLeads
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error fetching metrics' });
  }
});

module.exports = router;
