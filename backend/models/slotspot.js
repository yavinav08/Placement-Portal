import mongoose from "mongoose";
const { Schema, model } = mongoose;
import "mongoose-type-url";

const slotspotSchema = new Schema(
  {
    name: { 
    type: String , 
    default: "none",
    },

    is_slot:{ 
      type: Boolean , 
      required: true,
      default: 0,
    },

    
    priority : {
      type: Number,
      required: true,
      unique : [true, "Priority {VALUE} is already assigned!"], 
      default: 600,
      // dropDups: true
    }
  },
  
);

export default model("slotspot", slotspotSchema);
