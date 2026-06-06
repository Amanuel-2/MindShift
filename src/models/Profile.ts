import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IProfile extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  habit: string;
  customHabitLabel?: string;
  triggers: {
    times: string[];
    contexts: string[];
  };
  alternatives: string[];
  onboardingComplete: boolean;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProfileSchema = new Schema<IProfile>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    habit: { type: String, required: true },
    customHabitLabel: { type: String },
    triggers: {
      times: { type: [String], default: [] },
      contexts: { type: [String], default: [] },
    },
    alternatives: { type: [String], default: [] },
    onboardingComplete: { type: Boolean, default: false },
    timezone: { type: String, default: "UTC" },
  },
  { timestamps: true }
);

export const Profile: Model<IProfile> =
  mongoose.models.Profile ?? mongoose.model<IProfile>("Profile", ProfileSchema);
