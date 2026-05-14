import mongoose, { Schema, Document } from 'mongoose';

export interface IProfile extends Document {
  name: string;
  title: string;
  heroBio: string;
  aboutText: string;
  imageUrl: string;
  cvUrl: string;
}

const ProfileSchema: Schema = new Schema({
  name: { type: String, default: "ABDULLAH AL SIYAM" },
  title: { type: String, default: "CREATIVE GRAPHIC DESIGNER" },
  heroBio: { type: String, default: "I build visually appealing content..." },
  aboutText: { type: String, default: "My approach combines aesthetic brilliance..." },
  imageUrl: { type: String, default: "https://images.unsplash.com/photo-1558655146... (demo)" },
  cvUrl: { type: String, default: "#" },
}, { timestamps: true });

const Profile = mongoose.models.Profile || mongoose.model<IProfile>('Profile', ProfileSchema);
export default Profile;