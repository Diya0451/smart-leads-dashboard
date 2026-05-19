import mongoose, { Schema } from "mongoose";

export interface ILead extends mongoose.Document {
  name: string;
  email: string;
  status: string;
  source: string;
  createdBy: mongoose.Types.ObjectId;
}

const leadSchema = new Schema<ILead>(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "New",
        "Contacted",
        "Qualified",
        "Lost",
      ],
      default: "New",
    },

    source: {
      type: String,
      enum: [
        "Website",
        "Instagram",
        "Referral",
      ],
      required: true,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

export const LeadModel =
  mongoose.model<ILead>(
    "Lead",
    leadSchema
  );