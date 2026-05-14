import mongoose, { Schema, Document } from 'mongoose';

export interface IContactInfo extends Document {
  email: string;
  phone1: string;
  phone2: string;
  status: string; // "Available For Work"
}

const ContactInfoSchema: Schema = new Schema({
  email: { type: String, default: "hello@example.com" },
  phone1: { type: String, default: "+880 1234 567890" },
  phone2: { type: String, default: "" },
  status: { type: String, default: "Available For Work" },
}, { timestamps: true });

export default mongoose.models.ContactInfo || mongoose.model<IContactInfo>('ContactInfo', ContactInfoSchema);