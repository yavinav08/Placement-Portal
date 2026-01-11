import mongoose from "mongoose";
import validator from "validator";
import slotspot from "./slotspot.js";
const { Schema, model } = mongoose;

const adminSchema = new Schema({
  email: { type: String, required: true },
  encryptedPassword: { type: String, required: true },
});

const deadlineSchema = new Schema({
  resume_deadline: { type: Date },
  accept_resume: { type: Boolean, required: true, default: true },
  preference_list_deadline: { type: Date },
});

const emailSchema = new Schema({
  email: { type: String, required: true },
  programmes: [
    {
      ref: "programmes",
      type: mongoose.Types.ObjectId,
    },
  ],
});

const coordinatorSchema = new Schema({
  email: {
    type: String,
    validate: validator.isEmail,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  designation: String,
  mobile: String,
  savedAnnouncements: [
    {
      type: mongoose.Types.ObjectId,
      ref: "announcements",
    },
  ],
});

const adminData = new Schema({
  team: {
    type: String,
    default: "Placements",
  },
  // placement_email: String,
  // placement_group_email: String,
  deadline: deadlineSchema,
  portfolio_deadline : deadlineSchema,
  current_slot_spot: 
  {
    type: mongoose.Types.ObjectId,
    ref: "slotspot",
  },
  admin: adminSchema,
  coordinators: [coordinatorSchema],
  emails: [emailSchema],
});

const AdminData = mongoose.model("AdminData", adminData);

export default AdminData;
