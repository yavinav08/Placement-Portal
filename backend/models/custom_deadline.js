import mongoose from "mongoose";
const { Schema } = mongoose;

const customDeadlineSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    start: {
        type: Date,
    },
    end: {
        type: Date,
    },
        type:{
            type: String,
            enum: ["personal","general","application","test"],
        },
    description: {
        type: String,
    }
});

const CustomDeadline = mongoose.model("CustomDeadline", customDeadlineSchema);
export default CustomDeadline;