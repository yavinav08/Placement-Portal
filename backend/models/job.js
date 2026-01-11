import mongoose from "mongoose";
const { Schema, model } = mongoose;
import validator from "validator";
import "mongoose-type-url";

const cvSchema = new Schema(
  {
    type: {
      type: String,
      enum: {
        values: ["tech", "non_tech", "core"],
        message: "{VALUE} is not supported in type field",
      },
      required: true,
    },
    student: { type: mongoose.Types.ObjectId, ref: "student", required: true },
    status:{
      type: String,
      enum: {
        values: ["none", "shortlist", "waitlist","selected"],
      },
      default:"none"
    },
  },
  {
    timestamps: true,
  }
);

const salaryDetailSchema = new Schema({
  programme: {
    type: "string",
    required: true,
  },
  ctc: { type: Number, default: 0 },
  base: { type: Number, default: 0 },
  monthly: { type: Number, default: 0 },
});

const eligibilitySchema = new Schema({
  percentage_in_X: {
    type: Number,
    default: 0.0,
    required : true,
    min: [0, "Percentage X can not be lower than 0"],
    max: [100, "Percentage X can not be more than 100"],
  },
  percentage_in_XII: {
    type: Number,
    default: 0.0,
    required : true,
    min: [0, "Percentage XII can not be lower than 0"],
    max: [100, "Percentage XII can not be more than 100"],
  },
  allow_backlog: {
    type: Boolean,
    default : true
  }
});

const salarySchema = new Schema({
  currency: {
    type: String,
  },
  details: [
    {
      type: salaryDetailSchema,
    },
  ],
  additional:{
    type: String,
  },
  one_time_bonus: {
    type: Number,
  },
  additional_info: {
    type: String,
  },
  salary_structure: {
    // pdf file
    type: String,
    //required: true,
  },
  // is_accomodation_available: {
  //   type: Boolean,
  //   default: false,
  // },
  // provide_PPO: {
  //   type: Boolean,
  //   default: false,
  // }
});

const selectionSchema = new Schema({
  ppt: {
    type: Boolean,
  },
  // webinar: {
  //   type: Boolean,
  // },
  resume_shortlist: {
    type: Boolean,
  },
  technical_test: {
    type: Boolean,
  },
  aptitude_test: {
    type: Boolean,
  },
  offline_test: {
    type: Boolean,
  },
  online_test: {
    type: Boolean,
  },
  test_duration: {
    type: String,
  },
  test_requirements: {
    type: String,
  },
  group_discussion: {
    type: Boolean,
  },
  in_person_interview: {
    type: Boolean,
  },
  telephonic_interview: {
    type: Boolean,
  },
  // skype_interview: {
  //   type: Boolean,
  // },
  video_conferencing_interview: {
    type: Boolean,
  },
  medical_test: {
    type: Boolean,
  },
});

const bondSchema = new Schema({
  bond_document: {
    // pdf file
    type: String,
  },
  bond_duration_years: {
    type: Number,
  },
  bond_duration_months: {
    type: Number,
  },
  bond_details: {
    type: String,
  },
});

const programmeCriteriaSchema = new Schema({
  allowed: {
    type: Boolean,
    default: false,
  },
  cpi_cutoff: {
    type: Number,
    default: 0,
  },
});

const additionalSchema = new Schema({
  title: {
    type: String,
  },

  description: {
    type: String,
  },
});

const eligibleProgrammeSchema = new Schema({
  programme: {
    type: mongoose.Types.ObjectId,
    ref: "programmes",
  },
  major: {
    type: programmeCriteriaSchema,
  },
  minor: {
    type: programmeCriteriaSchema,
  },
});

const jobSchema = new Schema(
  {
    company: {
      type: mongoose.Types.ObjectId,
      ref: "Company",
    },
    status: {
      type: String,
      enum: {
        values: ["Complete", "Incomplete", "Approved"],
        message: "{VALUE} is not supported in type field",
      },
      default: "Incomplete",
    },
    application_deadline: {
      type: Date,
      required: false,
    },
    interview_deadline: {
      type: Date,
      required: false,
    },
    interview_instructions: {
      type: String,
    },
    job_designation: {
      type: String,
    },
    job_description: {
      type: String,
    },
    place_of_posting: {
      type: String,
    },
    data_of_joining: {
      type: Date,
      required: false,
    },
    num_openings: {
      type: Number,
      min: [1, "Openings cannot be less than One!"],
      default: 1,
    },
    bond: {
      type: Boolean,
    },
    bond_details: {
      type: bondSchema,
      required: false,
    },
    eligibility: {
      type: eligibilitySchema,
    },
    eligible_programmes: [
      {
        type: eligibleProgrammeSchema,
        required: false,
      },
    ],
    additional: {
      type: [additionalSchema],
    },
    salary: {
      type: salarySchema,
    },
    testDate:{
      type:Date,
      required:false,
    },
    selection_process: {
      type: selectionSchema,
    },
    application_deadline: {
      type: Date,
      required: false,
    },
    job_description_file: {
      // pdf file
      type: String,
    },
    cvs: [cvSchema],
    is_job_details_done: {
      type: Boolean,
    },
    is_eligibility_done: {
      type: Boolean,
    },
    is_salary_details_done: {
      type: Boolean,
    },
    is_selection_process_done: {
      type: Boolean,
    },
    is_bond_contract_done: {
      type: Boolean,
    },
    is_spot_slot_done : {
      type: Boolean,
    },
    is_additional_details_done: {
      type: Boolean,
    },
    is_portfolio_required:{
      type: Boolean
    },
    tag:{
      type:String,
      enum: {
        values: ["SDE","Design","Core","Consulting","Finance","Other"],
        message: "{VALUE} is not supported in type field",
      },
    },
    spot_slot :{
      type: mongoose.Types.ObjectId,
      ref: "slotspot",
    },
    shortListedStudents:{
      type: [mongoose.Schema.Types.ObjectId],
      ref: "student",
      default: [],
    },
    description: {
      type: String,
      default: "",
  }
  },
  {
    timestamps: true,
  }
);

jobSchema.virtual("registeredStudents").get(function () {
  return this.cvs.filter((el) => true && el.student).length;
});

const Jobs = mongoose.model("jobs", jobSchema);

export default Jobs;
