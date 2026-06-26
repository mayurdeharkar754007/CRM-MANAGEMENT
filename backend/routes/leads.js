const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const auth = require('../middleware/authMiddleware');
const Lead = require('../models/Lead');

// @route   GET api/leads
// @desc    Get all leads (admin/manager sees all, exec sees assigned)
router.get('/', auth, async (req, res) => {
  try {
    let leads;
    if (req.user.role === 'Executive') {
      leads = await Lead.find({ assignedUser: req.user.id }).populate('assignedUser', 'name').sort({ createdAt: -1 }).lean();
    } else {
      leads = await Lead.find().populate('assignedUser', 'name').sort({ createdAt: -1 }).lean();
    }
    res.json(leads);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/leads/:id
// @desc    Get a single lead by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('assignedUser', 'name').lean();
    if (!lead) return res.status(404).json({ msg: 'Lead not found' });
    
    // RBAC check
    if (req.user.role === 'Executive' && lead.assignedUser._id.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Not authorized to view this lead' });
    }
    
    res.json(lead);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'Lead not found' });
    res.status(500).send('Server Error');
  }
});

// @route   POST api/leads
// @desc    Create a lead
router.post('/', [auth, [
  check('fullName', 'Full name is required').not().isEmpty(),
  check('email', 'Email is required').isEmail()
]], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const newLead = new Lead({
      ...req.body,
      assignedUser: req.body.assignedUser || req.user.id,
      activityLog: [{
        action: 'Lead Created',
        description: `Lead created via ${req.body.source || 'Manual'}`
      }]
    });
    const lead = await newLead.save();
    
    // Emit socket event
    const io = req.app.get('io');
    if (io) {
      io.emit('leadUpdated', lead);
    }
    
    res.json(lead);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/leads/:id
// @desc    Update lead
router.put('/:id', auth, async (req, res) => {
  try {
    req.body.updatedAt = Date.now();
    let oldLead = await Lead.findById(req.params.id);
    if (!oldLead) return res.status(404).json({ msg: 'Lead not found' });

    let newActivity = [];
    if (req.body.status && req.body.status !== oldLead.status) {
      newActivity.push({
        action: 'Stage Changed',
        description: `Moved from ${oldLead.status} to ${req.body.status}`
      });
    }
    if (req.body.notes && req.body.notes !== oldLead.notes) {
      newActivity.push({
        action: 'Note Added',
        description: req.body.notes
      });
    }

    const updateData = { $set: req.body };
    if (newActivity.length > 0) {
      updateData.$push = { activityLog: { $each: newActivity } };
    }

    let lead = await Lead.findByIdAndUpdate(req.params.id, updateData, { new: true }).populate('assignedUser', 'name');
    
    // Emit socket event
    const io = req.app.get('io');
    if (io) {
      io.emit('leadUpdated', lead);
    }
    
    res.json(lead);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/leads/:id
// @desc    Delete lead
router.delete('/:id', auth, async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ msg: 'Lead not found' });
    res.json({ msg: 'Lead removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
