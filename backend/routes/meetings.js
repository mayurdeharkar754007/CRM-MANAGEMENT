const express = require('express');
const router = express.Router();
const Meeting = require('../models/Meeting');
const auth = require('../middleware/authMiddleware');

// @route   GET api/meetings
// @desc    Get all meetings for logged in user
router.get('/', auth, async (req, res) => {
  try {
    const meetings = await Meeting.find({ userId: req.user.id }).sort({ createdAt: -1 }).lean();
    res.json(meetings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/meetings
// @desc    Create a new meeting
router.post('/', auth, async (req, res) => {
  try {
    const newMeeting = new Meeting({
      ...req.body,
      userId: req.user.id
    });
    const meeting = await newMeeting.save();
    res.json(meeting);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
