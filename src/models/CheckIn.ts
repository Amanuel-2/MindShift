import mongoose, { Schema, type Document, type Model } from "mongoose";

export type CheckInStatus = "success" | "struggle" | "relapse";

export interface ICheckIn extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  date: string;
  status: CheckInStatus;
  note?: string;
  createdAt: Date;
}

const CheckInSchema = new Schema<ICheckIn>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: String, required: true },
    status: { type: String, enum: ["success", "struggle", "relapse"], required: true },
    note: { type: String },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

CheckInSchema.index({ userId: 1, date: 1 }, { unique: true });

export const CheckIn: Model<ICheckIn> =
  mongoose.models.CheckIn ?? mongoose.model<ICheckIn>("CheckIn", CheckInSchema);
