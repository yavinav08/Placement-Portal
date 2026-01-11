import Student from "../models/student.js";
import Job from "../models/job.js";
import Company from "../models/company.js";
import Announcements from "../models/announcement.js";
import { checkGreaterThanEqualToday } from "../utility/checkDateGreater.js";
import { contentCheck } from "../middlewares/contentCheck.js";
import catchAsync from "../errorHandler/catchAsync.js";
import AdminData from "../models/admin.js";
import https from 'https';
import url from 'url';
import { checkIsJobEligible } from "./jobController.js";


export const checkUrlType= async (urlString)=> {
  const parsedUrl = url.parse(urlString);
  // // console.log(parsedUrl);
  if (parsedUrl.hostname.includes('drive.google.com')) {
    // console.log('google');
    const result= await CheckGoogleDriveUrl(urlString)
    return result;
  // } else if (parsedUrl.hostname.includes('iitgoffice-my.sharepoint.com')) {
  //   // console.log('sharepoint');
  //  const result= await CheckSharepointURL(urlString)
  //  return result;
  }else {
    return false;
  }
}

const CheckGoogleDriveUrl =async(Url)=>{
  const url = Url;
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      const { statusCode } = res;
      if (statusCode === 200 ) {
        resolve(true); 
      } else {
        resolve(false); 
      }
    }).on('error', (err) => {
      reject(`Error while accessing site: ${err}`);
    });
  });
};

const CheckSharepointURL = (URL) => {
  const url = URL;

  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      const { statusCode } = res;
      if (statusCode === 200 || statusCode === 301 || statusCode === 302) {
        resolve(true); 
      } else {
        resolve(false); 
      }
    }).on('error', (err) => {
      reject(`Error while accessing site: ${err}`);
    });
  });
};

const updateProfile = catchAsync(async (req, res, next) => {
  const dontEditList = [
    "roll_number",
    "fee_remaining",
    "fee_paid",
    "jobs_applied",
    "preference_list",
    "major_cpi",
    "semester_wise_spi",
    "email",
    "role",
  ];
  let breakOut = null;
  dontEditList.every((ele) => {
    if (req.body.hasOwnProperty(ele)) {
      breakOut = ele;
      return false;
    }

    return true;
  });

  if (breakOut) {
    return res.status(403).json({
      status: "error",
      msg: `Cannot edit field!`,
      data: {
        breakOut: "Cannot Be edited!",
      },
    });
  }

  if (req.user.cv_verified) {
    const cvPastDeadline = [
      "hostel",
      "room_number",
      "mobile_campus",
      "mobile_campus_alt",
      "mobile_home",
      "address",
      "linkedin_url",
    ];
    let changes = {};
    cvPastDeadline.forEach((ele) => {
      if (ele in req.body) {
        changes[ele] = req.body[ele];
      }
    });
    var size = Object.keys(changes).length;
    if (size) {
      await Student.findByIdAndUpdate(req.user._id, changes, {
        new: true,
        runValidators: true,
      });
      const updatedDeets = await contentCheck(req);
      return res.status(200).json({
        status: "success",
        msg: "Successfully Updated!",
        data: updatedDeets,
      });
    }
    return res.status(403).json({
      status: "error",
      msg: "CV has been verified",
      data: {
        cv_verified: req.user.cv_verified,
      },
    });
  }

  const updatedDeets = await contentCheck(req);
  return res.status(200).json({
    status: "success",
    msg: "Successfully Updated!",
    data: updatedDeets,
  });
});

const updatePreferenceList = catchAsync(async (req, res, next) => {
  // problem -- store object ID
  const current_slot=(await AdminData.findOne())?.current_slot_spot;
  const deadlines = (await AdminData.findOne())?.deadline;
  const today = new Date();
  if (
    !(
      !checkGreaterThanEqualToday(deadlines.resume_deadline) &&
      !deadlines.accept_resume
    )
  ) {
    return res.status(404).json({
      status: "error",
      msg: "CV verification not complete!",
      data: {
        curtime: today.getTime(),
        resume_deadline: deadlines.resume_deadline.getTime(),
        accept_resume: deadlines.accept_resume,
      },
    });
  }
  if (!checkGreaterThanEqualToday(deadlines.preference_list_deadline)) {
    return res.status(404).json({
      status: "error",
      msg: "Preference List deadline crossed",
      data: {
        curtime: today.getTime(),
        preference_list_deadline: deadlines.preference_list_deadline.getTime(),
      },
    });
  }

  if(!req.body.preference_list || req.body.preference_list==[]){
    return res.status(404).json({
      status: "error",
      msg: "Empty prefrence list",
    });
  }
  const stud = await Student.findById(req.user._id);
  const isPlaced = stud?.status==="Placed_Student";
  if(isPlaced)
  {
    return res.status(403).json({
      msg: "Student already placed",
      status: "error",
      data: {
        jobPlaced: stud?.job_placed,
      },
    });
  }
  const studentDetails = await Student.findByIdAndUpdate(
    req.user._id,
    {
      preference_list: req.body.preference_list,
    },
    { new: true, runValidators: true }
  );
const student_slot= await Job.find({
  _id:studentDetails.preference_list,
  spot_slot:current_slot
});
if(student_slot.length===0 || !student_slot)
{
  return res.status(404).json({
    status: "error",
    msg: "Prefrence List Not Updated!",
  });
}
  return res.status(200).json({
    status: "success",
    msg: "Successfully Updated Preference List",
    data: studentDetails,
  });
});

const getPreferenceList = catchAsync(async (req, res) => {
  const deadlines = (await AdminData.findOne())?.deadline;
  const current_slot=(await AdminData.findOne())?.current_slot_spot;
  const today = new Date();
  if (
    !(
      !checkGreaterThanEqualToday(deadlines.resume_deadline) &&
      !deadlines.accept_resume
    )
  ) {
    return res.status(403).json({
      success: false,
      error: "CV verification not complete",
      data: {
        curtime: today.getTime(),
        resume_deadline: deadlines.resume_deadline.getTime(),
        accept_resume: deadlines.accept_resume,
      },
    });
  }
  const slotWise=await Student.findById(req.user._id);
  let slot_wise_preference_list = [];
  for(let i=0;i<slotWise.preference_list.length;i++){
    const job_slot = await Job.findById(slotWise.preference_list[i]).exec();
    if(!job_slot.spot_slot || job_slot.spot_slot.equals(current_slot)){
      slot_wise_preference_list.push(slotWise.preference_list[i]);
    }
  }
  slotWise.preference_list=slot_wise_preference_list;
  await slotWise.save();
  const studentDetails = await Student.findById(req.user._id)
    .select("preference_list")
    .populate({
      path: "preference_list",
      select: "job_designation",
      populate: {
        path: "company",
        select: "company_name",
      },
    });
   
  return res.status(200).json({
    status: "success",
    msg: "preference_list fetched successfully",
    data: studentDetails.preference_list,
  });
});

const getAppliedJobStatus = catchAsync(async (req, res, next) => {
  try {
    const studID = req.user._id;
    const student = await Student.findById(studID);
    const jobStatuses = [];

    for (const jobApplication of student.jobs_applied) {
      const jobId = jobApplication.job;
      const job = await Job.findById(jobId);
      const company = await Company.findById(job.company);

      const jobStatus = {
        job_id : job._id,
        company_name: company.company_name,
        job_designation : job.job_designation,
        cv_type : jobApplication.profile,
        status: jobApplication.status,
        
      };

      jobStatuses.push(jobStatus);
    }

    return res.status(200).json({
      status:"success",
      msg: "Applied jobs fetched successfully",
      data:jobStatuses,
    })
  } catch (error) {
    console.error('Error retrieving applied job status:', error);
    throw error;
  }
});

const getAppliedJobStatusCurrentSlotWise = catchAsync(async (req, res, next) => {
  
  try {
    const studID = req.user._id;
    const slotID = req.params.id;
    const student = await Student.findById(studID);
    const jobStatuses = [];

    for (const jobApplication of student.jobs_applied) {
      const jobId = jobApplication.job;
      const job = await Job.findById(jobId);
      const company = await Company.findById(job.company);
      if (job.spot_slot.toString() === slotID) {
        const jobStatus = {
          job_id : job._id,
          company_name: company.company_name,
          job_designation : job.job_designation,
          cv_type : jobApplication.profile,
          status: jobApplication.status,
          
        };
        jobStatuses.push(jobStatus);
      }
      
    }

    return res.status(200).json({
      status:"success",
      msg: "Applied jobs fetched successfully",
      data:jobStatuses,
    })
  } catch (error) {
    console.error('Error retrieving applied job status:', error);
    throw error;
  }
});



const jobsAppliedStudent = catchAsync(async (req, res, next) => {
  const student = await Student.findById(req.user._id).populate({
    path: "jobs_applied.job",
    select: "job_designation",
    populate: {
      path: "company",
      select: "company_name _id ",
    },
  });

  if(student?.status==="Placed_Student")
  {
    return res.status(200).json({
      status:"success",
      msg:"Student already placed!!",
      data:0,
    })
  }

  return res.status(200).json({
    status: "success",
    msg: "Applied jobs fetched successfully",
    data: student.jobs_applied,
  });
});

const studentHomepage = catchAsync(async (req, res) => {
  const stud = await Student.findById(req.user._id);
  const isPlaced = stud?.status==="Placed_Student";
  if(isPlaced)
  {
    return res.status(200).json({
      msg: "Student already placed",
      status: "success",
      data: {
        jobPlaced: stud?.job_placed,
      },
    });
  }
  const announcements = await Announcements.find({ branches: stud.major });

  const totalJobs = stud.jobs_applied.length;
  if (stud.minor) {
    const minorAnnouncements = await Announcements.find({
      branches: stud.minor,
    });
    announcements.concat(minorAnnouncements);
  }

  res.status(200).json({
    msg: "Homepage fetched successfully",
    status: "success",
    data: {
      profile: stud,
      announcements: announcements,
      totalJobs: totalJobs,
    },
  });
});

const applyJob = catchAsync(async (req, res, next) => {
  // needs profile: {'core', 'tech', 'non_tech'}

  const jobId = req.params.id;
  const jobDetails = await Job.findById(jobId);

  if (!req.body.profile) {
    return res.status(403).json({
      msg: "No profile selected",
      data: {
        profile: "Not Found",
      },
      status: "error",
    });
  }
  if (!jobDetails) {
    return res.status(404).json({
      status: "error",
      msg: "Could not find job with given ID",
      data: {
        jobId: "Not Found",
      },
    });
  }

  const today = new Date();
  if (today.getTime() > jobDetails.application_deadline.getTime()) {
    return res.status(403).json({
      status: "error",
      msg: "Application deadline for this job has passed!",
      data: {
        curtime: new Date().getTime(),
        application_deadline: jobDetails.application_deadline.getTime(),
      },
    });
  }

  const profile = req.body.profile;

  const studentDetails = await Student.findById(req.user._id);
  const isPlaced = studentDetails?.status==="Placed_Student";
  if(isPlaced)
  {
    return res.status(403).json({
      msg: "Student already placed",
      status: "error",
      data: {
        jobPlaced: studentDetails?.job_placed,
      },
    });
  }


  if(studentDetails?.status!=="Sitting_Placement")
  {
    return res.status(403).json({
      status: "error",
      msg: "Student is not eligible for this job due to his status",
      data: [studentDetails.status],
    });
  }

  const max_profile_limit = studentDetails.max_profiles
    ? studentDetails.max_profiles
    : 55;

  if (studentDetails.jobs_applied.length >= max_profile_limit) {
    return res.status(403).json({
      status: "error",
      msg: "Student has already applied for max profiles",
      data: [studentDetails.jobs_applied],
    });
  }

  if(studentDetails.schooling.x_percentage<jobDetails.eligibility.percentage_in_X||studentDetails.schooling.xii_percentage<jobDetails.eligibility.percentage_in_XII)
  {
    return res.status(403).json({
      status: "error",
      msg: "Student is not eligible for this job due to 10th or 12th class percentage",
      data: [studentDetails.schooling],
    });
  }
  const current_slot = (await AdminData.findOne())?.current_slot_spot;
  let eligible = checkIsJobEligible(studentDetails.major,studentDetails.minor,studentDetails.major_cpi,studentDetails.minor_cpi,jobDetails,current_slot);

  if(!eligible)
  {
    return res.status(403).json({
      status: "error",
      msg: "Student is not eligible for this job due to branch or cpi or slot",
      data: [studentDetails.jobs_applied],
    });
  }
  
  const jobApp = {
    job: jobId,
    profile: profile,
  };

  if (
    jobDetails.cvs.filter((el) => el.student.toString() === req.user._id)
      .length == 0
  ) {
    jobDetails.cvs.push({ type: profile, student: studentDetails });
    await jobDetails.save();
  }

  if (
    studentDetails.jobs_applied.filter((el) => el.job.toString() === jobId)
      .length === 0
  ) {
    studentDetails.jobs_applied.push(jobApp);
    studentDetails.preference_list.push(jobId);
    await studentDetails.save();
  }
  return res.status(200).json({
    status: "success",
    data: studentDetails.jobs_applied,
    msg: "Successfully Applied",
  });
});

const withdrawJob = catchAsync(async (req, res, next) => {
  const jobId = req.params.id;
  const jobDetails = await Job.findById(jobId).populate("cvs");

  if (!jobDetails) {
    return res.status(404).json({
      status: "error",
      data: {
        jobId: "Not Found",
      },
      msg: "Could not find job with this ID!",
    });
  }
  const today = new Date();
  if (today.getTime() > jobDetails.application_deadline.getTime()) {
    return res.status(403).json({
      status: "error",
      data: {
        curtime: new Date().getTime(),
        application_deadline: jobDetails.application_deadline.getTime(),
      },
      msg: "Application deadline for this job has passed! No changes can be made now",
    });
  }
  const studentDetails = await Student.findById(req.user._id);

  studentDetails.jobs_applied = studentDetails.jobs_applied.filter(
    (el) => el.job.toString() !== jobId
  );
  studentDetails.preference_list = studentDetails.preference_list.filter(
    (el) => el.toString() !== jobId
  );

  jobDetails.cvs = jobDetails.cvs.filter(
    (el) => el.student.toString() !== req.user._id
  );
  await jobDetails.save();

  await studentDetails.save();

  return res.status(200).json({
    status: "success",
    data: studentDetails.jobs_applied,
    msg: "Successfully Withdrawn",
  });
});

export {
  updateProfile,
  studentHomepage,
  updatePreferenceList,
  getPreferenceList,
  getAppliedJobStatus,
  jobsAppliedStudent,
  getAppliedJobStatusCurrentSlotWise,
  applyJob,
  withdrawJob,
};
