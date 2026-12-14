import mongoose from 'mongoose';

const siteSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, unique: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Site', siteSchema);