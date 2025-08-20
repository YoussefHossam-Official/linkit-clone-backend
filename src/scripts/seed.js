import 'dotenv/config';
import mongoose from 'mongoose';
import Org from '../models/Org.js';
import School from '../models/School.js';
import User from '../models/User.js';
import Student from '../models/Student.js';
import Assessment from '../models/Assessment.js';

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Seeding...');
  await Promise.all([Org.deleteMany({}), School.deleteMany({}), User.deleteMany({}), Student.deleteMany({}), Assessment.deleteMany({})]);

  const org = await Org.create({ name: 'Alex District', code: 'alex' });
  const school = await School.create({ org: org._id, name: 'Sidi Gaber School', code: 'sgs' });
  const admin = new User({ org: org._id, school: school._id, email: 'admin@demo.com', name: 'Admin', role: 'ADMIN', passwordHash: 'x' });
  await admin.setPassword('Admin123!');
  await admin.save();

  const students = await Student.insertMany([
    { org: org._id, school: school._id, studentId: 'S001', name: 'Ahmed Hassan', grade: 'G7' },
    { org: org._id, school: school._id, studentId: 'S002', name: 'Sara Ali', grade: 'G7' }
  ]);

  const assessment = await Assessment.create({
    org: org._id,
    title: 'G7 Math – Fractions',
    subject: 'Math',
    grade: 'G7',
    status: 'PUBLISHED',
    standards: [
      { code: 'M.G7.NS.1', description: 'Apply and extend previous understandings of operations with fractions.' }
    ],
    items: [
      { itemId: 'Q1', type: 'MCQ', standardCode: 'M.G7.NS.1', points: 1, choices: ['1/2','3/4','1/4','2/3'], answer: '3/4' },
      { itemId: 'Q2', type: 'NUMERIC', standardCode: 'M.G7.NS.1', points: 2, answer: 5 }
    ]
  });

  console.log('Seeded.');
  process.exit(0);
};

run().catch(e => { console.error(e); process.exit(1); });
