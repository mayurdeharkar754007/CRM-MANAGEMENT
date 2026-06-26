const mongoose = require('mongoose');

const MeetingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  time: { type: String, required: true },
  type: { type: String, required: true }, // e.g., 'Zoom', 'Google Meet', 'In Person'
  attendees: { type: Number, default: 1 },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Meeting', MeetingSchema);
