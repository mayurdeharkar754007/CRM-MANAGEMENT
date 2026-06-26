const mongoose = require('mongoose');

const EmailSchema = new mongoose.Schema({
  sender: { type: String, required: true },
  subject: { type: String, required: true },
  body: { type: String },
  time: { type: String, required: true },
  isUnread: { type: Boolean, default: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Email', EmailSchema);
