import mongoose from 'mongoose';
const SchoolSchema = new mongoose.Schema({
  org: { type: mongoose.Schema.Types.ObjectId, ref: 'Org', required: true, index: true },
  name: { type: String, required: true },
  code: { type: String, required: true }
}, { timestamps: true });
SchoolSchema.index({ org: 1, code: 1 }, { unique: true });
export default mongoose.model('School', SchoolSchema);
