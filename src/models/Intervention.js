import mongoose from 'mongoose';

const InterventionSchema = new mongoose.Schema({
  org: { type: mongoose.Schema.Types.ObjectId, ref: 'Org', required: true, index: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true, index: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true, index: true },
  title: { type: String, required: true },
  plan: { type: String },
  threshold: { type: Number, default: 0.6 },
  status: { type: String, enum: ['TODO','IN_PROGRESS','DONE'], default: 'TODO' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Intervention', InterventionSchema);
