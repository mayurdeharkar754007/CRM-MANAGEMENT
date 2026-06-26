const express = require('express');
const router = express.Router();
const Email = require('../models/Email');
const auth = require('../middleware/authMiddleware');

// @route   GET api/emails
// @desc    Get all emails for logged in user
router.get('/', auth, async (req, res) => {
  try {
    const emails = await Email.find({ userId: req.user.id }).sort({ createdAt: -1 }).lean();
    res.json(emails);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/emails
// @desc    Create a new email
router.post('/', auth, async (req, res) => {
  try {
    const newEmail = new Email({
      ...req.body,
      userId: req.user.id
    });
    const email = await newEmail.save();
    res.json(email);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/emails/:id/read
// @desc    Mark email as read
router.put('/:id/read', auth, async (req, res) => {
  try {
    const email = await Email.findById(req.params.id);
    if (!email) return res.status(404).json({ msg: 'Email not found' });
    if (email.userId.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }
    
    email.isUnread = false;
    await email.save();
    res.json(email);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
