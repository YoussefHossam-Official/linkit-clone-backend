import mongoose from 'mongoose';

const StudentSchema = new mongoose.Schema({
  org: { type: mongoose.Schema.Types.ObjectId, ref: 'Org', required: true, index: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true, index: true },
  studentId: { type: String, required: true },
  name: { type: String, required: true },
  grade: { type: String, required: true }
}, { timestamps: true });

StudentSchema.index({ org: 1, school: 1, studentId: 1 }, { unique: true });

export default mongoose.model('Student', StudentSchema);
