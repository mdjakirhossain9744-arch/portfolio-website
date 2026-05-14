import mongoose, { Schema, Document } from 'mongoose';

export interface IStat extends Document {
  number: string; // যেমন: "50+", "20+"
  label: string;  // যেমন: "Photoshop Projects", "Brand Identities"
}

const StatSchema: Schema = new Schema({
  number: { type: String, required: true },
  label: { type: String, required: true },
}, { timestamps: true });

const Stat = mongoose.models.Stat || mongoose.model<IStat>('Stat', StatSchema);
export default Stat;