import Student from "../models/student.js";

const contentCheck = async (req) => {
  const studentDetails = await Student.findByIdAndUpdate(
    req.user._id,
    req.body,
    { new: true, runValidators: true }
  )
    .populate("major")
    .populate("minor");

  const fields = [
    "gender",
    "dob",
    "nationality",
    "hostel",
    "room_number",
    "mobile_campus",
    "disability",
    "address",
    "pincode",
    "rank_category",
  ];
  const schoolingFields = [
    "x_percentage",
    "x_pass_year",
    "x_board",
    "x_exam_medium",
    "xii_percentage",
    "xii_pass_year",
    "xii_exam_board",
    "xii_exam_medium",
  ];

  let profileStatus = true;
  fields.forEach((ele) => {
    if (!studentDetails[ele]) {
      profileStatus = false;
    }
  });

  schoolingFields.forEach((ele) => {
    if (!studentDetails.schooling || !studentDetails.schooling[ele]) {
      profileStatus = false;
    }
  });
  if (profileStatus) {
    studentDetails.registration_complete = true;
    await studentDetails.save();
  }

  return studentDetails;
};

const jobFieldsCheck = (job) => {
  const requiredFields = [
    "company",
    "job_designation",
    "job_description",
    "num_openings",
    "eligibile_programmes",
    "application_deadline",
    {
      selection_process: [
        "ppt",
        "webinar",
        "resume_shortlist",
        "technical_test",
        "aptitude_test",
        "offline_test",
        "online_test",
        "test_duration",
        "test_requirements",
        "group_discussion",
        "on_campus_interview",
        "telephonic_interview",
        "skype_interview",
        "video_conferencing_interview",
        "medical_test",
      ],
    },
    {
      eligible_programmes: ["programme", "major", "minor"],
    },
    "salary",
  ];

  requiredFields.forEach((ele) => {
    if (typeof ele === "string") {
      if (!job.hasOwnProperty(ele)) {
        return false;
      }
    } else {
      const key = Object.keys(ele)[0];

      ele[key].forEach((smolEle) => {
        if (!job[key].hasOwnProperty(smolEle)) {
          return false;
        }
      });
    }
  });

  return true;
};

export { contentCheck, jobFieldsCheck };
