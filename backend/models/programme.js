import mongoose from "mongoose";
const { Schema, model } = mongoose;
import "mongoose-type-url";

const programmeSchema = new Schema(
  {
    displayName: {
      type: String,
      required: false,
    },
    discipline: {
      type: String,
      required: false,
    },
    programme: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: false,
    },
    major: {
      type: Boolean,
      default: false,
    },
    minor: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

programmeSchema.pre("save", function (next) {
  this.displayName = this.programme + "-" + this.discipline;
  next();
});

export default model("programmes", programmeSchema);
