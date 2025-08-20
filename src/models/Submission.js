import mongoose from 'mongoose';

const SubmissionSchema = new mongoose.Schema({
  org: { type: mongoose.Schema.Types.ObjectId, ref: 'Org', required: true, index: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true, index: true },
  assessment: { type: mongoose.Schema.Types.ObjectId, ref: 'Assessment', required: true, index: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true, index: true },
  responses: [{
    itemId: String,
    response: mongoose.Schema.Types.Mixed,
    score: Number,
    maxPoints: Number,
    standardCode: String
  }],
  totalScore: Number,
  maxScore: Number
}, { timestamps: true });

SubmissionSchema.index({ org: 1, assessment: 1, student: 1 }, { unique: true });

export default mongoose.model('Submission', SubmissionSchema);
