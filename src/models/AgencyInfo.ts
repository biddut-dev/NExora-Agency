import mongoose, { Schema, Document } from "mongoose";

export interface IAgencyInfo extends Document {
  agencyId: string;
  name: string;
  phone?: string;
  email?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  active: boolean;
}

const AgencyInfoSchema: Schema = new Schema(
  {
    agencyId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true },
    facebook: { type: String, trim: true },
    instagram: { type: String, trim: true },
    linkedin: { type: String, trim: true },
    active: { type: Boolean, default: true },
  },
  { collection: "agency_info" }
);

export default mongoose.models.AgencyInfo || mongoose.model<IAgencyInfo>("AgencyInfo", AgencyInfoSchema);
