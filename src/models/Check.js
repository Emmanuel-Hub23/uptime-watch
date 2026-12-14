import mongoose from 'mongoose';

const checkSchema = new mongoose.Schema({
  site: { type: mongoose.Schema.Types.ObjectId, ref: 'Site', required: true, index: true },
  ok: { type: Boolean, required: true },
  statusCode: { type: Number, default: null },
  responseTimeMs: { type: Number, default: null },
  error: { type: String, default: null },
  checkedAt: { type: Date, default: Date.now },
});

export default mongoose.model('Check', checkSchema);