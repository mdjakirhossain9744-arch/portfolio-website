import mongoose, { Schema, Document } from 'mongoose';

export interface IReview extends Document {
  clientName: string;
  company: string;
  text: string;
  rating: number;
}

const ReviewSchema: Schema = new Schema({
  clientName: { type: String, required: true },
  company: { type: String, required: true },
  text: { type: String, required: true },
  rating: { type: Number, default: 5 },
}, { timestamps: true });

export default mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema);