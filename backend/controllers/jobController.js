import Jobs from "../models/job.js";
import Student from "../models/student.js";
import Company from "../models/company.js";
import Programmes from "../models/programme.js";
import slotspot from "../models/slotspot.js";
import Admin from "../models/admin.js"
import Announcement from "../models/announcement.js";
import fsp from "fs/promises"; // Help to manage, access and edit file in a folder.
import XLSX from "xlsx";
import { dirname } from "path";
import { fileURLToPath } from "url";
import { convertToOneObject, deflate } from "../utility/convertToOneObject.js";
import child_process from "child_process";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import { checkGreaterThanEqualToday } from "../utility/checkDateGreater.js";
import { sendEmailWithHtml } from "./emailController.js";
import {
  getHTMLForJAFComplete,
  getHtmlForJAFCreation,
  getHTMLForJAFCreationPlacement,
  getHTMLForJAFUpdate,
} from "../utility/emailHtml.js";
import { stripUrl } from "../utility/stripUrl.js";
import catchAsync from "../errorHandler/catchAsync.js";
import { pipeline } from "stream";
import { promisify } from "util";
import archiver from "archiver";
import got from "got";
import fs, { fdatasyncSync } from "fs";
import getFileUrl from "../multerUpload/getFileUrl.js";
import AdminData from "../models/admin.js";
import { logger } from "../errorHandler/Logger.js";

const pipelineP = promisify(pipeline);

const getAllJobs = catchAsync(async (req, res, next) => {
  const jobDetails = await Jobs.find()
    .select("_id job_designation createdAt application_deadline status spot_slot")
    .populate([{ path: "company", select: "_id company_name" },{path : "spot_slot"}]);

  return res.status(200).json({
    status: "success",
    msg: "All job details fetched successfully",
    count: jobDetails.length,
    data: jobDetails,
  });
});

const getJob = catchAsync(async (req, res, next) => {
  var jobDetails={};
  const userRole = req.headers['user-role'];
  if(userRole === "company")
  {
    jobDetails = await Jobs.findById(req.params.jobId)
    .select("-cvs -spot_slot") //? just added -spot_slot as company can't access those
    .populate({ path: "company", select: "-password -seckey" });
  }
  else if(userRole === "coordinator"){
    jobDetails = await Jobs.findById(req.params.jobId)
    .populate([{ path: "company", select: "-password -seckey" },{ path: "spot_slot"}]);
  }
  else
  {
    
    jobDetails = await Jobs.findById(req.params.jobId)
    .select("-cvs -num_openings") //? It was same as what was before
    .populate([{ path: "company", select: "-password -seckey -first_point -second_point" },{ path: "spot_slot"}]);
      //? To expand the spot_slot field, can remove it also
  }

  if(!jobDetails) {
    return res.status(404).json({
      status: "error",
      msg: "Job id " + req.params.jobId + " not found",
      data: {
        error: "Element not found",
      },
    });
  }

  return res.status(200).json({
    status: "success",
    msg: "Job id " + req.params.jobId + " details fetched successfully",
    data: jobDetails,
  });
});

// placement email
const postJob = catchAsync(async (req, res, next) => {
  let company = await Company.findById(req.user._id);
  if (!company) {
    return res.status(401).json({
      status: "error",
      msg: "Company not found in the database",
      data: {
        error: "Unauthorized to create a JAF",
      },
    });
  }
  let updatedFields = {};
  if (req.files) {
    for (let [k, v] of Object.entries(req.files)) {
      updatedFields[k] = getFileUrl(v[0]);
    }
  }

  const uniqueCheck = await Jobs.findOne({
    company: req.user._id,
    job_designation: req.body.job_designation,
  });

  if (uniqueCheck) {
    return res.status(403).json({
      status: "error",
      msg: "Job designation for this company already exists!",
      data: {
        job_designation: req.body.job_designation,
      },
    });
  }

  const programmes = await Programmes.find({});
  const eligible_programmes = programmes.map((el) => {
    return {
      programme: el._id,
      major: {
        allowed: el.major,
        cpi_cutoff: 0,
      },
      minor: {
        allowed: el.minor,
        cpi_cutoff: 0,
      },
    };
  });

  let job = await Jobs.create({
    ...req.body,
    ...updatedFields,
    company: req.user._id,
    eligible_programmes,
  });

  let attachments = [];
  if (job.job_description_file) {
    attachments.push({
      path: job.job_description_file,
      filename: "Job_Desciption.pdf",
    });
  }

  if (job?.salary?.salary_structure) {
    attachments.push({
      path: job?.salary?.salary_structure,
      filename: "Salary_Structure.pdf",
    });
  }

  if (job?.bond_details?.bond_document) {
    attachments.push({
      path: job?.bond_details?.bond_document,
      filename: "Bond_Contract.pdf",
    });
  }

  const jobDetails = await Jobs.findById(job._id).populate({
    path: "company",
    select: "-password -seckey",
  });
  sendEmailWithHtml(
    process.env.PLACEMENT_EMAIL,
    getHTMLForJAFCreationPlacement(jobDetails),
    `${jobDetails.company.company_name} Recruitment Drive`,
    attachments
  );

  return res.status(201).json({
    status: "success",
    msg: "Job posted successfully",
    data: job,
  });
});

const updateJob = catchAsync(async (req, res, next) => {
  let job = await Jobs.findById(req.params.jobId);
  if ((req.body["status"] || req.body["spot_slot"] || req.body["tag"])&& req.user.role !== "admin") {
    return res.status(403).json({
      status: "error",
      msg: "Only Coordination can change the status or spot/slot or tag of the job",
      data: {
        error: "Status Changes aren't allowed.",
      },
    });
  }
  if (!job) {
    return res.status(404).json({
      status: "error",
      msg: "Job id " + req.params.jobId + " not found in the database",
      data: {
        error: "Element not found",
      },
    });
  }
  if (job.status === "Approved" && req.user.role !== "admin") {
    return res.status(403).json({
      status: "error",
      msg: "Job details can't be updated after approval",
      data: {
        error: "Job has already been approved. Changes aren't allowed now",
      },
    });
  }

  let updatedFields = {};
  if (req.files) {
    for (let [k, v] of Object.entries(req.files)) {
      updatedFields[k] = getFileUrl(v[0]);
    }
  }
  // let salaryDetails ={}
  // if(req.body.salary){
  //   salaryDetails = req.body.salary;
  // }
  let salaryDetails = JSON.parse(req.body.salary || "{}");
  // console.log("1",salaryDetails);
  salaryDetails = {
    ...job.toObject().salary,
    ...salaryDetails,
  };
  // console.log("2",salaryDetails);
  if (req.body["spot_slot"]) {
    let slotSpotValue = await slotspot.findOne({
      name: { $regex: new RegExp(req.body["spot_slot"], "i") },
    });

    if (!slotSpotValue) {
      return res.status(403).json({
        status: "error",
        msg: "Slot/Spot data not found!",
        data: {
          error: "Element not found in slotspot database",
        },
      });
    } 
  
    req.body["spot_slot"] = slotSpotValue._id;
  }

  let updateData = {
    ...req.body,
    ...updatedFields,
  };
  if (updateData["salary.salary_structure"]) {
    salaryDetails = {
      ...salaryDetails,
      salary_structure: updateData["salary.salary_structure"],
    };
    delete updateData["salary.salary_structure"];
  }

  updateData = {
    ...updateData,
    salary: salaryDetails,
  };

  delete updateData["salary.salary_structure"];
  // console.log("3",updateData);
  const jobDetails = await Jobs.findByIdAndUpdate(
    req.params.jobId,
    updateData,
    {
      new: true,
      runValidators: true,
      // setDefaultsOnInsert: false
    }
  ).populate([{ path: "company", select: "-password -seckey" },{path : "spot_slot"}]);
  
  // complete incomplete check

  let markComplete = true;
  const requiredFields = [
    "is_job_details_done",
    "is_eligibility_done",
    "is_salary_details_done",
    "is_selection_process_done",
    "is_additional_details_done",
  ];

  requiredFields.forEach((ele) => {
    if (!(ele in jobDetails && jobDetails[ele])) {
      markComplete = false;
    }
  });

  if (markComplete && jobDetails.status === "Incomplete") {
    jobDetails.status = "Complete";
    await jobDetails.save();
  }

  // To make the admin approve only if spot/slot is assigned
  let jobStatusPrevious = jobDetails.status; // To revert back to previous status

  if(req.body["status"] && req.body["status"] === "Approved")
  {
    if(!jobDetails["is_spot_slot_done"] || !jobDetails["spot_slot"] || !jobDetails["application_deadline"]) //? is_spot_slot_done needs to be changed in frontend after the coordinator changes the spot
    {
      jobDetails.status = jobStatusPrevious;
      await jobDetails.save();
      return res.status(403).json({
        status: "error",
        msg: "Job can't be approved",
        data: {
          error: "Day/Deadline not assigned, Assign Day/Deadline to approve the job.",
        },
      });
    }
  }

  let attachments = [];
  if (job.job_description_file) {
    attachments.push({
      path: job.job_description_file,
      filename: "Job_Desciption.pdf",
    });
  }

  if (job?.salary?.salary_structure) {
    attachments.push({
      path: job?.salary?.salary_structure,
      filename: "Salary_Structure.pdf",
    });
  }

  if (job?.bond_details?.bond_document) {
    attachments.push({
      path: job?.bond_details?.bond_document,
      filename: "Bond_Contract.pdf",
    });
    
  }

  // const adminData = await AdminData.findOne();
  // const currentSlotSpot = adminData.current_slot_spot;
  // if (jobDetails.status == "Approved" && req.user.role === "admin" && jobDetails.spot_slot._id.toString() === currentSlotSpot.toString()) {
  //   sendEmailWithHtml(
  //     process.env.PLACEMENT_GROUP,
  //     getHTMLForJAFComplete(jobDetails),
  //     `Job Application Update`,
  //     attachments
  //   );
  // }

  if (jobDetails.status == "Complete" && req.user.role !== "admin") {
    sendEmailWithHtml(
      process.env.PLACEMENT_EMAIL,
      getHTMLForJAFComplete(jobDetails),
      `Job Application Complete`,
      attachments
    );
  }

  return res.status(200).json({
    status: "success",
    msg: "Job id " + req.params.jobId + " updated successfully",
    data: jobDetails,
  });
});

const getRegisteredStudents = catchAsync(async (req, res) => {
  const job = await Jobs.findById(req.params.jobId).populate({
    path: "cvs",
    populate: {
      path: "student",
      match: { "status": { $ne: "Placed_Student" } },
      select: "roll_number email name major_cpi category majo cv",
      populate: {
        path: "major",
        select: "programme department discipline",
      },
    },
  });
  if (!job) {
    return res.status(404).json({
      status: "error",
      msg: "Element not found",
      data: {
        jobId: "Not Found",
      },
    });
  }
  const cvs = job.cvs.filter((el) => true && el.student);

  return res.status(200).json({
    status: "success",
    msg: "fetched successfully!",
    data: cvs,
  });
});

// TODO: Check the job application deadline logic.
const checkIsJobEligible = (major, minor, major_cpi, minor_cpi, job, current_slot) => {
  if (!job.application_deadline) return false;

  // if (current_slot && job.spot_slot.toString() !== current_slot.toString()) return false;

  if (job.status !== "Approved") return false;
  let is_eligible = false;
  for (let programme of job.eligible_programmes) {
    if (
      major &&
      programme.programme &&
      programme.programme.toString() == major.toString() &&
      programme.major?.allowed
    ) {
      is_eligible = is_eligible || major_cpi >= programme.major.cpi_cutoff - 0.05;
    }

    if (
      !is_eligible &&
      minor &&
      programme.programme &&
      programme.programme.toString() == minor.toString() &&
      programme.minor?.allowed
    ) {
      is_eligible = is_eligible || minor_cpi >= programme.minor.cpi_cutoff - 0.05;
    }

    if (is_eligible) break;
  }

  return is_eligible;
};

const getAllPreviousSlotJobs = catchAsync(async (req,res)=>{
  const deadlines = (await AdminData.findOne())?.deadline;
    if (
      !(
        !checkGreaterThanEqualToday(deadlines.resume_deadline) &&
        !deadlines.accept_resume
      )
    ) {
      return res.status(403).json({
        status: "error",
        data: {
          curtime: new Date().getTime(),
          resume_deadline: deadlines.resume_deadline.getTime(),
          accept_resume: deadlines.accept_resume,
        },
        msg: "Please wait! Applications are not open yet.",
      });
    }
  const current_slot = (await AdminData.findOne())?.current_slot_spot;

  let page = Number(req.query.page)|| 1;
  let lim = Number(req.query.limit)|| 2500;

  let curr_slot = await slotspot.findOne({
    _id:current_slot
  })

  let prev_slots = await slotspot.find({
    priority:{ $lt: curr_slot.priority }
  })

  let previousSlotJobs = await Jobs.find({
    status: "Approved",
    spot_slot: { $in: prev_slots },
  })
    .populate({
      path: "company",
      select: "company_name -_id",
    })
    .select("_id company job_designation application_deadline")
    .sort("application_deadline").skip((page-1)*lim).limit(lim);

    let totalPreviousSlotJobs = await Jobs.find({
      status: "Approved",
      spot_slot: { $in: prev_slots },
    })
      .populate({
        path: "company",
        select: "company_name -_id",
      })
      .select("_id company job_designation application_deadline")
      .sort("application_deadline").count();
  
    return res.status(200).json({
      status: "success",
      msg: "fetched successfully!",
      data: previousSlotJobs,
      count: totalPreviousSlotJobs,
    });
})

const getJobDaywise = catchAsync(async (req, res, next)=>{
  let slotID = req.params.slotID;
  let given_slot = await slotspot.findById(slotID);
  if(!given_slot)
  {
    return res.status(403).json({
      status:"error",
      msg:"Slot/Spot is Wrong",
    })
  }

  let givenDayJobs = await Jobs.find({
    status: "Approved",
    spot_slot: { $in: given_slot },
  })
    .populate({
      path: "company",
      select: "company_name -_id",
    })
    .select("_id company job_designation application_deadline")
    .sort("application_deadline")

    if(!givenDayJobs)
    {
      return res.status(403).json({
        status: "error",
        msg:"No JAF found"
      })
    }

    return res.status(200).json({
      status:"success",
      msg:"Fetched successfully",
      jafs:givenDayJobs,
    });

});

const getAllCurrentSlotJobs = catchAsync(async (req,res)=>{
  const deadlines = (await AdminData.findOne())?.deadline;
    if (
      !(
        !checkGreaterThanEqualToday(deadlines.resume_deadline) &&
        !deadlines.accept_resume
      )
    ) {
      return res.status(403).json({
        status: "error",
        data: {
          curtime: new Date().getTime(),
          resume_deadline: deadlines.resume_deadline.getTime(),
          accept_resume: deadlines.accept_resume,
        },
        msg: "Please wait! Applications are not open yet.",
      });
    }
  const current_slot = (await AdminData.findOne())?.current_slot_spot;

  let page = Number(req.query.page)|| 1;
  let lim = Number(req.query.limit)|| 2500;

  let currentSlotJobs = await Jobs.find({
    status: "Approved",
    spot_slot: current_slot,
  })
    .populate({
      path: "company",
      select: "company_name -_id",
    })
    .select("_id company job_designation application_deadline")
    .sort("-application_deadline").skip((page-1)*lim).limit(lim);
  
    let TotalCurrentSlotJobs = await Jobs.find({
      status: "Approved",
      spot_slot: current_slot,
    })
      .populate({
        path: "company",
        select: "company_name -_id",
      })
      .select("_id company job_designation application_deadline")
      .sort("-application_deadline").count();
  
    return res.status(200).json({
      status: "success",
      msg: "fetched successfully!",
      data: currentSlotJobs,
      count: TotalCurrentSlotJobs,
    });
})

const getEligibleJobs = catchAsync(async (req, res) => {
  const deadlines = (await AdminData.findOne())?.deadline;
  if (
    !(
      !checkGreaterThanEqualToday(deadlines.resume_deadline) &&
      !deadlines.accept_resume
    )
  ) {
    return res.status(403).json({
      status: "error",
      data: {
        curtime: new Date().getTime(),
        resume_deadline: deadlines.resume_deadline.getTime(),
        accept_resume: deadlines.accept_resume,
      },
      msg: "Please wait! Applications are not open yet.",
    });
  }
  const stud = await Student.findById(req.user._id);
  if (!stud) throw "Student does not exists !!";
  let page = Number(req.query.page)|| 1;
  let lim = Number(req.query.limit)|| 2500;
  if(stud?.status==="Placed_Student")
  {
    return res.status(200).json({
      status: "success",
      msg: "Student already Placed",
      data: {
        jobPlaced:stud.job_placed,
      },
    });
  }
  let query = {
    status: "Approved",
    application_deadline: { $ne: null },
    $or: [{
      eligibility:{ $exists: false }
    },
    {
      "eligibility.percentage_in_X": { $lte: stud.schooling.x_percentage },
      "eligibility.percentage_in_XII": { $lte: stud.schooling.xii_percentage },
    }
  ],
    eligible_programmes: {
      $elemMatch: {
        $or: [
          {
            programme: stud.major,
            "major.allowed": true,
            "major.cpi_cutoff": { $lte: (stud.major_cpi || 0)+ 0.05},
          },
          {
            programme: stud.major,
            "major.allowed": true,
            "major.cpi_cutoff": null,
          },
          {
            programme: stud.minor,
            "minor.allowed": true,
            "minor.cpi_cutoff": { $lte: (stud.minor_cpi || 0) + 0.05 },
          },
          {
            programme: stud.minor,
            "minor.allowed": true,
            "minor.cpi_cutoff": null,
          },
        ],
      },
    },
  }

  if (req.param("tag")) {
    query.tag = req.param("tag");
  }

  if(stud.backlogs>0){
    query["$or"][1]["eligibility.allow_backlog"] = true;
  }
  
  let elegibleJobs = await Jobs.find(query)
    .populate({
      path: "company",
      select: "company_name -_id",
    })
    .select("_id company job_designation application_deadline")
    .sort("-application_deadline").skip((page-1)*lim).limit(lim);

    let TotalElegibleJobs = await Jobs.find(query)
    .populate({
      path: "company",
      select: "company_name -_id",
    })
    .select("_id company job_designation application_deadline")
    .sort("-application_deadline").count();

  return res.status(200).json({
    status: "success",
    msg: "fetched successfully!",
    data: elegibleJobs,
    count: TotalElegibleJobs,
  });
});

/*
  This api download all the registered students data for a particular job.
  It only downloads the field that are required by user. 

  req.body should contain json like below: 
  {
    "data": ["name", "roll_number"]
  }
  NOTE: Be Carefull about the property you pass inside data, it should be the 
  same name which we are using in the db. 
*/
const downloadAllRegisteredStudentForJobWithFilter = catchAsync(
  async (req, res) => {
    let filters_array = req.body.data;
    let sendCV = false;
    if (filters_array.includes("cv")) {
      sendCV = true;
      filters_array = filters_array.filter((el) => el !== "cv");
    }

    const job = await Jobs.findById(req.params.jobId)
      .populate({
        path: "cvs",
        populate: {
          path: "student",
          match: { "status": { $ne: "Placed_Student" } },
          populate: "major minor",
          select : "-category",
        },
      })
      .lean();

    if (!job) {
      return res.status(404).json({
        status: "error",
        msg: "Could not find job details with given id",
        data: {
          jobId: "Not Found",
        },
      });
    }

    const studentDetailsDeflated = job.cvs
      .filter((el) => true && el.student)
      .map(({ type, student }) => {
        const detail = deflate(student.toObject());
        const returnObj = {};

        for (let [k, v] of Object.entries(detail)) {
          if (filters_array.includes(k)) {
            returnObj[k] = v;
          }
        }
        if (sendCV) {
          returnObj["Resume"] = student["cv"][type];
        }

        return returnObj;
      });

    var wb = XLSX.utils.book_new();

    var temp = JSON.stringify(studentDetailsDeflated);
    temp = JSON.parse(temp);

    // TODO: Rename column(key of object) before converting to xlsx
    var ws = XLSX.utils.json_to_sheet(temp);

    var down = `./uploads/downloadData/student_data_${Date.now()}.xlsx`;
    XLSX.utils.book_append_sheet(wb, ws, "Sheet 1");
    XLSX.writeFile(wb, down);

    res.download(down);
  }
);

const downloadAllJobs = catchAsync(async (req, res) => {
  const jobs = await Jobs.find(req.body || {})
    .select(
      "-eligibility -eligible_programmes -bond_details -cvs -additional -__v \
        -is_job_details_done -is_eligibility_done -is_salary_details_done -is_spot_slot_done -is_selection_process_done \
         -is_bond_contract_done -is_additional_details_done -approval_status -updatedAt\
        "
    )
    .populate({
      path: "company",
      select: "-_id company_name",
    });

  const jobsDeflated = convertToOneObject(jobs);

  var wb = XLSX.utils.book_new();

  var temp = JSON.stringify(jobsDeflated);
  temp = JSON.parse(temp);

  // TODO: Rename column(key of object) before converting to xlsx
  var ws = XLSX.utils.json_to_sheet(temp);
  var down = `./uploads/downloadData/jobs_data_${Date.now()}.xlsx`;
  XLSX.utils.book_append_sheet(wb, ws, "Sheet 1");
  XLSX.writeFile(wb, down);

  res.download(down);
});

const approveJob = catchAsync(async (req, res, next) => {
  const jobDetails = await Jobs.findById(req.params.jobId)
    .populate("company")
    .populate({
      path: "eligible_programmes",
      populate: {
        path: "programme",
      },
    });
  if (!jobDetails) {
    return res.status(404).json({
      status: "error",
      msg: "Job Details not found!",
      data: {
        error: "Could not find job with given ID",
      },
    });
  }

  if(!jobDetails["is_spot_slot_done"] || !jobDetails["spot_slot"] || !jobDetails["application_deadline"])
  {
    return res.status(403).json({
      status: "error",
      msg: "Job can't be approved",
      data: {
        error: "Day/Deadline not assigned, Assign Day/Deadline to approve the job.",
      },
    });
  }

  jobDetails.status = "Approved";

  await jobDetails.save();

  // const allStudents = await Student.find();

  // const newAnnouncement = await Announcement.create({
  //   subject: "New Job Alert!",
  //   description: `${jobDetails.company.company_name} is hiring for ${jobDetails.job_designation}`,
  //   sendToAll: false,
  // });

  // await newAnnouncement.save();

  // let attachments = [];
  // if (jobDetails.job_description_file) {
  //   attachments.push({
  //     path: jobDetails.job_description_file,
  //     filename: "Job_Desciption.pdf",
  //   });
  // }

  // // if (jobDetails?.salary?.salary_structure) {
  // //   attachments.push({
  // //     path: jobDetails?.salary?.salary_structure,
  // //     filename: "Salary_Structure.pdf",
  // //   });
  // // }

  // if (jobDetails?.bond_details?.bond_document) {
  //   attachments.push({
  //     path: jobDetails?.bond_details?.bond_document,
  //     filename: "Bond_Contract.pdf",
  //   });
  // }

  // sendEmailWithHtml(
  //   process.env.PLACEMENT_GROUP,
  //   getHtmlForJAFCreation(jobDetails),
  //   `${jobDetails.company.company_name} Recruitment Drive`,
  //   attachments
  // );

  // const jobUnpopulated = await Jobs.findById(req.params.jobId);

  // allStudents.forEach(async (ele) => {
  //   const eligible = checkIsJobEligible(
  //     ele.major,
  //     ele.minor,
  //     ele.major_cpi,
  //     ele.minor_cpi,
  //     jobUnpopulated
  //   );

  //   if (eligible) {
  //     const studentDetails = await Student.findById(ele._id);
  //     studentDetails.personalAnnouncements.push(newAnnouncement._id);
  //     await studentDetails.save();
  //   }
  // });

  return res.status(200).json({
    status: "success",
    msg: "Job Approved",
  });
});


const sendInfo = catchAsync(async (req, res, next) => {
  const type = req.query.type;
  const jobDetails = await Jobs.findById(req.params.jobId)
    .populate("company")
    .populate({
      path: "eligible_programmes",
      populate: {
        path: "programme",
      },
    });
  if (!jobDetails) {
    return res.status(404).json({
      status: "error",
      msg: "Job Details not found!",
      data: {
        error: "Could not find job with given ID",
      },
    });
  }

  if(!jobDetails["is_spot_slot_done"] || !jobDetails["spot_slot"]||jobDetails["status"]!="Approved"||jobDetails["application_deadline"]==null)
  {
    return res.status(403).json({
      status: "error",
      msg: "Announcement Cannot be sent",
      data: {
        error: "All required details are not filled or job is not approved.",
      },
    });
  }

  if (type === "creation") {

    const allStudents = await Student.find();

    const newAnnouncement = await Announcement.create({
      subject: "New Job Alert!",
      description: `${jobDetails.company.company_name} is hiring for ${jobDetails.job_designation}`,
      sendToAll: false,
    });

    await newAnnouncement.save();

    let attachments = [];
    if (jobDetails.job_description_file) {
      attachments.push({
        path: jobDetails.job_description_file,
        filename: "Job_Desciption.pdf",
      });
    }

    if (jobDetails?.salary?.salary_structure) {
      attachments.push({
        path: jobDetails?.salary?.salary_structure,
        filename: "Salary_Structure.pdf",
      });
    }

    if (jobDetails?.bond_details?.bond_document) {
      attachments.push({
        path: jobDetails?.bond_details?.bond_document,
        filename: "Bond_Contract.pdf",
      });
    }

    sendEmailWithHtml(
      process.env.PLACEMENT_GROUP,
      getHtmlForJAFCreation(jobDetails),
      `${jobDetails.company.company_name} Recruitment Drive`,
      attachments
    );

    const jobUnpopulated = await Jobs.findById(req.params.jobId);

    allStudents.forEach(async (ele) => {
      const eligible = checkIsJobEligible(
        ele.major,
        ele.minor,
        ele.major_cpi,
        ele.minor_cpi,
        jobUnpopulated
      );

      if (eligible) {
        const studentDetails = await Student.findById(ele._id);
        studentDetails.personalAnnouncements.push(newAnnouncement._id);
        await studentDetails.save();
      }
    });
    return res.status(200).json({
      status: "success",
      msg: "Announcement Sent",
      data: newAnnouncement,
    });
  }else{
    let attachments = [];
    if (jobDetails.job_description_file) {
      attachments.push({
        path: jobDetails.job_description_file,
        filename: "Job_Desciption.pdf",
      });
    }
    
  const adminData = await AdminData.findOne();
  const currentSlotSpot = adminData.current_slot_spot;
  if (jobDetails.status == "Approved" && req.user.role === "admin") {
    sendEmailWithHtml(
      process.env.PLACEMENT_GROUP,
      getHTMLForJAFUpdate(jobDetails),
      `Job Application Update`,
      attachments
    );
  }
  return res.status(200).json({
    status: "success",
    msg: "Update Announcement Sent",
  });
  }

  
});


async function isExists(path) {
  try {
    await fsp.access(path);
    return true;
  } catch {
    return false;
  }
}

async function createDir(dirname) {
  try {
    const exist = await isExists(dirname);
    if (!exist) {
      await fsp.mkdir(dirname, { recursive: true });
    }
  } catch (err) {
    logger.info("Director Exists", dirname);
  }
}

/**
 * @param {String} sourceDir: /some/folder/to/compress
 * @param {String} outPath: /path/to/created.zip
 * @returns {Promise}
 */
function zipDirectory(sourceDir, outPath) {
  const archive = archiver("zip", { zlib: { level: 9 } });
  const stream = fs.createWriteStream(outPath);

  return new Promise((resolve, reject) => {
    archive
      .directory(sourceDir, false)
      .on("error", (err) => reject(err))
      .pipe(stream);

    stream.on("close", () => resolve());
    archive.finalize();
  });
}

function deleteDirAndFile(dirName, zipName) {
  return new Promise((resolve, reject) => {
    fs.rmdir(dirName, { recursive: true }, err => {
      if (err) {
        logger.error(`Error deleting directory ${dirName}`,{});
        reject(err);
      } else {
        logger.info(`Directory ${dirName} deleted successfully.`);
        fs.unlink(zipName, err => {
          if (err) {
            logger.error(`Error deleting file ${zipName}`,{});
            reject(err);
          } else {
            logger.info(`File ${zipName} deleted successfully.`,{});
            resolve();
          }
        });
      }
    });
  });
}

const removeIfExists = async (path) => {
  let done = false;
  try {
    await fsp.unlink(path);
    done = true;
  } catch (err) {
    logger.info(`${path} Not a File`);
  }
  if (!done) {
    try {
      await fsp.rm(path, { recursive: true, force: true });
      done = true;
    } catch (err) {
      logger.info(`${path} Not a Dir`);
    }
  }
  logger.info(`${path} Cleanup complete`);
};

const getStreamPromise = async (element, dirname) => {
  const filename =
    dirname +
    "/" +
    element.student.roll_number +
    "_" +
    element.student.name +
    ".pdf";
  const isFilePresent = await isExists(filename);
  if (isFilePresent) {
    logger.info("File Found " + filename, {});
    return Promise.resolve(true);
  }

  logger.info("Downloading " + filename, {});
  try {

    await pipelineP(
      got.stream(element.student.cv[element.type]),
      fs.createWriteStream(filename)
    );
  } catch (err) {
    logger.debug("Element", element);
    logger.error("Error in converting to file ", err);
  }
  return Promise.resolve(true);
};

const sendZipTar = (dirname, res) => {
  child_process.exec(
    `tar -czf '${dirname}.zip' '${dirname}'`,
    (err, stdout, stderr) => {
      if (!err) {
        logger.info("Zip Complete", {});
        const fileType = "application/zip";
        res.contentType(fileType);
        return fs.createReadStream(dirname + ".zip").pipe(res);
      }
      logger.error("Error in zip cv", err);
      return res.status(400).send({});
    }
  );
};

const downloadJobCVs = catchAsync(async (req, res) => {
  const job = await Jobs.findById(req.params.jobId)
  .select("cvs")
  .populate({
    path: "cvs",
    populate: {
      path: "student",
      match: { status: { $ne: "Placed_Student" } },
    },
  });

  if (!job) {
    return res.status(404).json({
      success: false,
      msg: "Job not found",
    });
  }

  const dirname = "./uploads/jobCVs/" + "IITG_CVCollection_JAF" + job._id;
  const zipFileName = dirname + ".zip";
  //await removeIfExists(dirname);
  //await removeIfExists(zipFileName);
  await createDir(dirname);
  const cvs = job.cvs.filter((el) => true && el.student);
  const promises = cvs.map(async (el) => await getStreamPromise(el, dirname));

  await Promise.all(promises);
  logger.info("Starting zip ", {});
  await zipDirectory(dirname, zipFileName);
  // get everything as a buffer
  logger.info("Zip Complete", {});
  //return sendZipTar(dirname, res);
  const fileType = "application/zip";
  res.download(zipFileName,function(err) {
    if (err) {
      // console.log(err); 
    }
    deleteDirAndFile(dirname,zipFileName);
    
  });
});

const getRegisteredStudent = catchAsync(async (req, res) => {
  const jobId = req.params.jobId;

  const job = await Jobs.findById(jobId).populate("cvs");
  if (!job) {
    return res.status(404).json({
      data: req.params,
      msg: "Job Not Found",
      status: "error",
    });
  }
  const cvId = req.params.cvId;
  const cv = job.cvs.find((el) => el._id.toString() === cvId);
  if (!cv) {
    return res.status(403).json({
      data: req.params,
      msg: "CV not found",
      status: "error",
    });
  }
  else
  {
    const student = await Student.findById(cv.student)
    .select("status");
    if(student.status==="Placed_Student")
    return res.status(403).json({
      data: {
        jobPlaced: cv.job_placed,
        params:req.params,
      },
      msg: "Student already placed! Cant access!!",
      status: "error",
    });
  }
  const student = await Student.findById(cv.student)
    .populate("major")
    .populate("minor");

  if (!student) {
    return res.status(404).json({
      data: req.params,
      msg: "No student present",
      status: "error",
    });
  }

  return res.status(200).json({
    data: {
      ...student.toObject(),
      cvProfile: cv.type,
    },
    msg: "Student data fetched!!",
    status: "success",
  });
});

const setInterviewDeadline = catchAsync(async (req, res) => {
  const jobId = req.params.jobId;

  const job = await Jobs.findById(jobId).populate("cvs");
  if (!job) {
    return res.status(404).json({
      data: req.params,
      msg: "Job Not Found",
      status: "error",
    });
  }
  const deadline = req.body.interviewDeadline
  job.interview_deadline = deadline
  const instructions = req.body.interviewInstructions
  job.interview_instructions = instructions
  await job.save();

  return res.status(200).json({
    data: {
      deadline,
      instructions
    },
    msg: "Deadline Updated!!",
    status: "success",
  });
});

export {
  getAllJobs,
  getJob,
  postJob,
  updateJob,
  getRegisteredStudents,
  getEligibleJobs,
  downloadAllRegisteredStudentForJobWithFilter,
  downloadAllJobs,
  approveJob,
  checkIsJobEligible,
  downloadJobCVs,
  getRegisteredStudent,
  getAllPreviousSlotJobs,
  getAllCurrentSlotJobs,
  sendInfo,
  getJobDaywise,
  setInterviewDeadline
};
