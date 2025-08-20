import mongoose from 'mongoose';

const AssessmentSchema = new mongoose.Schema({
  org: { type: mongoose.Schema.Types.ObjectId, ref: 'Org', required: true, index: true },
  title: { type: String, required: true },
  subject: { type: String, enum: ['Math','ELA','Science','Other'], default: 'Other' },
  grade: { type: String, required: true },
  status: { type: String, enum: ['DRAFT','PUBLISHED','ARCHIVED'], default: 'DRAFT' },
  standards: [{ code: String, description: String }],
  items: [{
    itemId: String,
    type: { type: String, enum: ['MCQ','OPEN','NUMERIC'], default: 'MCQ' },
    standardCode: String,
    points: { type: Number, default: 1 },
    choices: [String],
    answer: mongoose.Schema.Types.Mixed
  }]
}, { timestamps: true });

export default mongoose.model('Assessment', AssessmentSchema);
