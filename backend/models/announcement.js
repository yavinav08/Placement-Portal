import mongoose from "mongoose";
const { Schema, model } = mongoose;
import "mongoose-type-url";

const attachmentSchema = new Schema(
  {
    path: { type: String, required: true },
    filename: { type: String },
  },
  {
    timestamps: true,
  }
);

const announcementSchema = new Schema(
  {
    email_alias: {
      type: String,
      default: "",
    },
    subject: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    branches: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "programmes",
      default: [],
    },
    attachments: [attachmentSchema],
    sendToAll: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default model("announcements", announcementSchema);
