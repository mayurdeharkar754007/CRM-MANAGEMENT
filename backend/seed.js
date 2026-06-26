require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Lead = require('./models/Lead');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smartcrm';

const seedDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected for seeding...');

    await User.deleteMany();
    await Lead.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('password123', salt);

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@smartcrm.com',
      password,
      role: 'Admin'
    });

    const exec = await User.create({
      name: 'Sales Executive',
      email: 'sales@smartcrm.com',
      password,
      role: 'Executive'
    });

    await Lead.create([
      {
        fullName: 'John Smith',
        company: 'Acme Corp',
        email: 'john@acme.com',
        phone: '123-456-7890',
        industry: 'Software',
        budget: 12000,
        status: 'New Lead',
        priority: 'High',
        assignedUser: exec._id
      },
      {
        fullName: 'Jane Doe',
        company: 'Globex',
        email: 'jane@globex.com',
        phone: '987-654-3210',
        industry: 'Cloud',
        budget: 8500,
        status: 'Contacted',
        priority: 'Medium',
        assignedUser: exec._id
      },
      {
        fullName: 'Alice Johnson',
        company: 'Soylent Corp',
        email: 'alice@soylent.com',
        budget: 22000,
        status: 'Proposal Sent',
        priority: 'High',
        assignedUser: admin._id
      }
    ]);

    console.log('Database seeded successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
