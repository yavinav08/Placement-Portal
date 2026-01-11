import { users } from "../config/userDetails.js";
import Company from "../models/company.js";
import Job from "../models/job.js";
import { checkIsJobEligible } from "../controllers/jobController.js";
import Student from "../models/student.js";
import job from "../models/job.js";
import catchAsync from "../errorHandler/catchAsync.js";
import logger from "../config/logger.js";

const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    logger.info(`LogIn | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    return next();
  } else {
    res.redirect("/"); // redirect to login page
  }
};

const validUser = (req, res, next) => {
  const email = req.user.email;
  next();
  return;
  users.forEach((ele) => {
    if (ele === email.toLowerCase()) {
      return next();
    }
  });
  return res.redirect("/auth/failure"); // failure redirect
};

const studentAuth = (req, res, next) => {
  // req.user  = { // for testing!! remove later
  //   role : 'student',
  //   _id : '62ee3ed0a6dc8a11756fe672'
  // };
  if (!req.user || req.user.role !== "student") {
    logger.error(`Unauthorized student API | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    return res.status(401).json({
      data: [],
      status: "error",
      msg: "Unauthorized",
    });
  } else {
    logger.info(`Authorized Student APIs | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    next();
  }
};

const adminAuth = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    logger.error(`Unauthorized cordinator APIs | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    // console.log("Unautorize: ",req.user.email);1
    return res.status(401).json({
      status: "error",
      data: [],
      msg: "Unauthorized",
    });
  } else {
    logger.info(`Authorized Cordinator APIs | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    // console.log("Coordinator Currently Using: ",req.user.email);
    next();
  }
};

const admiOrCompanyAuth = (req, res, next) => {
  // req.user  = { // for testing!! remove later
  //   role : 'admin',
  //   _id : '62ff4709523f09629f86f306'
  // };
  if (!req.user || !(req.user.role == "admin" || req.user.role == "company")) {
    logger.error(`Unauthorized Company/Cordinator APIs | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    return res.status(401).json({
      status: "error",
      data: [],
      msg: "Unauthorized",
    });
  } else {
    logger.info(`Authorized Company/Cordinator APIs | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    next();
  }
};

const companyAuth = (req, res, next) => {
  // req.user  = { // for testing!! remove later
  //   role : 'admin',
  //   _id : '62ef47cb9b8a2115e40a2885'
  // };
  if (!req.user) {
    logger.error(`Unauthorized company APIs | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    return res.status(401).json({
      status: "error",
      data: [],
      msg: "Unauthorized",
    });
  } else {
    if (req.user.role === "admin" || req.user.role === "company") {
      logger.info(`Authorized company APIs | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
      next();
    } else {
      logger.error(`Unauthorized company APIs | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
      return res.status(401).json({
        status: "error",
        data: [],
        msg: "Unauthorized",
      });
    }
  }
};

const fileAuth = catchAsync(async (req, res, next) => {
  // req.user = {
  //   role: 'company',
  //   _id: '62f4a24a045456881b829663'
  // }
  if (!req.user) {
    logger.error(`Unauthorized file APIs | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    return res.status(401).json({
      status: "error",
      data: [],
      msg: "Unauthorized",
    });
  }

  if (req.user.role === "company") {
    const jobId = req.params.jobId;
    const jobDetails = await Job.findById(jobId).select("company");
    if (req.user._id === jobDetails.company.toString()) {
      logger.info(`Authorized file APIs by company | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
      next();
    } else {
      logger.error(`Unauthorized file APIs by company | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
      return res.status(401).json({
        status: "error",
        data: [],
        msg: "Unauthorized",
      });
    }
  } else if (req.user.role === "admin") {
    logger.info(`Authorized file APIs by cordinator | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    next();
  } else if (req.user.role === "student") {
    const stud = await Student.findById(req.user._id);
    const jobDetails = await job.findById(req.params.jobId);
    if (
      checkIsJobEligible(
        stud.major,
        stud.minor,
        stud.major_cpi,
        stud.minor_cpi,
        jobDetails
      )
    ) {
      logger.info(`Authorized file APIs by student | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
      next();
    } else {
      logger.error(`Unauthorized file APIs by student | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
      return res.status(401).json({
        status: "error",
        data: [],
        msg: "Unauthorized",
      });
    }
  } else {
    logger.error(`Unauthorized file APIs | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    return res.status(401).json({
      status: "error",
      data: [],
      msg: "Unauthorized",
    });
  }
});

export {
  isAuthenticated,
  validUser,
  studentAuth,
  adminAuth,
  companyAuth,
  fileAuth,
  admiOrCompanyAuth,
};
