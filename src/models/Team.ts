import mongoose, { Schema, Document } from "mongoose";

export interface ITeam extends Document {
  memberId: string;
  name: string;
  role: string;
  phone?: string;
  email?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  bio: string;
  certifications: string[];
  projects: string[];
  active: boolean;
}

const TeamSchema: Schema = new Schema(
  {
    memberId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true },
    facebook: { type: String, trim: true },
    instagram: { type: String, trim: true },
    linkedin: { type: String, trim: true },
    bio: { type: String, default: "" },
    certifications: { type: [String], default: [] },
    projects: { type: [String], default: [] },
    active: { type: Boolean, default: true },
  },
  { collection: "team_members" }
);

export default mongoose.models.Team || mongoose.model<ITeam>("Team", TeamSchema);
