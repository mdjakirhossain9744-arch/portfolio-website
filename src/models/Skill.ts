import mongoose, { Schema, Document } from 'mongoose';

export interface ISkill extends Document {
  name: string;
  percentage: number; /* স্কিল কতো % সেটা এখানে সেভ হবে */
}

const SkillSchema: Schema = new Schema({
  name: { type: String, required: true },
  percentage: { type: Number, required: true },
}, { timestamps: true });

const Skill = mongoose.models.Skill || mongoose.model<ISkill>('Skill', SkillSchema);
export default Skill;