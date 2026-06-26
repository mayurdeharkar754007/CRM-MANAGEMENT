const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  company: { type: String },
  email: { type: String, required: true },
  phone: { type: String },
  source: { type: String, default: 'Manual' },
  industry: { type: String },
  budget: { type: Number },
  productInterest: { type: String },
  priority: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
  status: { 
    type: String, 
    enum: ['New Lead', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Won', 'Lost'], 
    default: 'New Lead' 
  },
  score: { type: Number, default: 0 },
  assignedUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  notes: { type: String },
  activityLog: [{
    action: { type: String },
    description: { type: String },
    date: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Lead', LeadSchema);
