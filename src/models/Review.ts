import mongoose, { Schema, Document } from "mongoose";

export interface IReview extends Document {
  clientName: string;
  rating: number;
  review: string;
  companyName?: string;
  clientImage?: string;
  createdAt: Date;
}

const ReviewSchema: Schema = new Schema(
  {
    clientName: { type: String, required: true, trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    review: { type: String, required: true, trim: true },
    companyName: { type: String, trim: true },
    clientImage: { type: String, trim: true },
    createdAt: { type: Date, default: Date.now },
  },
  { collection: "reviews" }
);

export default mongoose.models.Review || mongoose.model<IReview>("Review", ReviewSchema);
