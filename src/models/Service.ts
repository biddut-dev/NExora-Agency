import mongoose, { Schema, Document } from "mongoose";

export interface IService extends Document {
  title: string;
  description: string;
  price: number;
  duration: string;
  active: boolean;
}

const ServiceSchema: Schema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    duration: { type: String, required: true, trim: true },
    active: { type: Boolean, default: true },
  },
  { collection: "services" }
);

export default mongoose.models.Service || mongoose.model<IService>("Service", ServiceSchema);
