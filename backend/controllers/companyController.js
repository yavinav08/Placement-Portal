import dotenv from "dotenv";
import Student from "../models/student.js";
import Company from "../models/company.js";
import Jobs from "../models/job.js";
import XLSX from "xlsx";
import bcrypt from "bcrypt"; // Package use to hash a password string.
const saltRounds = 10; // SaltRounds for our password to hash.
import got from "got";
import JWT from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET;
import catchAsync from "../errorHandler/catchAsync.js";
import { sendEmailWithHtml } from "./emailController.js";
import mongoose from "mongoose";
import {
  getHtmlForCompanyRegistration,
  getHtmlForCompanyRegistrationPC,
  getHTMLForPasswordChange,
} from "../utility/emailHtml.js";
import { companyUpload } from "../multerUpload/uploadMiddlewares.js";
import getFileUrl from "../multerUpload/getFileUrl.js";
import e from "express";

const register = async (req, res) => {
  var company_desc_path = "";
  var company_desc = "";

  companyUpload(req, res, async function (err) {
    const email = req.body.email;
    const emailAllow = req.body.emailAllow;
    const seckey = await bcrypt.hash(JWT_SECRET, saltRounds);
    const tokenx = JWT.sign({ email }, seckey);
    const isComp = await Company.findOne({ email: email });
    if (isComp) {
      return res.status(400).json({
        data: isComp,
        msg: "Company already registered",
        status: "error",
      });
    } else {
      if (req.file === undefined && err) {
        // Checking if there is a file in the input
        return res.status(403).json({
          data: [],
          msg: err.message,
          status: "error",
        });
      } else if (req.file === undefined) {
        company_desc = req.body.company_desc;
      } else {
        company_desc_path = getFileUrl(req.file);
      }

      const first_point = {
        email: req.body.F_email,
        full_name: req.body.F_name,
        alt_email: req.body.F_altemail,
        contact: req.body.F_contact,
      };

      const second_point = {
        email: req.body.S_email,
        full_name: req.body.S_name,
        alt_email: req.body.S_altemail,
        contact: req.body.S_contact,
      };

      bcrypt.hash(req.body.password, saltRounds, async (err, hash) => {
        if (err) {
          return res.status(400).json({
            data: [],
            msg: err.message,
            status: "error",
          });
        } else {
          var path = "";
          if (req.file !== undefined) {
            path = getFileUrl(req.file);
          }
          if (req.body.company_name) {
            const details = await Company.findOne({
              company_name: req.body.company_name,
            });
            if (details) {
              return res.status(403).json({
                status: "error",
                data: {
                  company_name: "Already Exists!",
                },
                msg: "Company already exists with the given name!",
              });
            }
          }
          const item = await Company.create({
            // Create Item and save item in the Database
            email: req.body.email,
            password: hash,
            company_name: req.body.company_name,
            postal_address: req.body.postal_address,
            website_url: req.body.website_url,
            office_contact: req.body.office_contact,
            organization_type: req.body.organization_type,
            industry_sec: req.body.industry_sec,
            company_desc: company_desc,
            company_desc_path: path,
            first_point: first_point,
            second_point: second_point,
            token: tokenx,
            seckey: seckey,
          });
          if(emailAllow)
          {
            sendEmailWithHtml(
              req.body.email,
              getHtmlForCompanyRegistration(
                email,
                req.body.password,
                process.env.AUTH_REDIRECT
              ),
              "IIT Guwahati Recruitment Drive | Registration Confirmation"
            );
          }
          

          const emailBody = getHtmlForCompanyRegistrationPC(
            req.body.company_name
          );
          sendEmailWithHtml(
            // pc emails
            process.env.PLACEMENT_EMAIL,
            emailBody,
            `Company Registration: ${req.body.company_name}`
          );
          const token = JWT.sign({ user: { email: email } }, JWT_SECRET);

          res.status(200).json({ msg: "Company Registratin Complete" });
        }
      });
      // Everything went fine.
    }
  });
};

const sendResetPasswordLink = catchAsync(async (req, res) => {
  const { email } = req.body;
  const company = await Company.findOne({ email });
  if (!company) {
    return res.status(404).json({
      data: [],
      msg: "Company not found",
      status: "error",
    });
  } else {
    const frontendUrl =
      process.env.AUTH_REDIRECT + "auth/login/recruiter/reset";

    const emailBody = getHTMLForPasswordChange(company, frontendUrl);
    sendEmailWithHtml(
      // pc emails
      company.email,
      emailBody,
      `Password Reset: ${company.company_name}`
    );
    return res.status(200).json({
      data: [],
      msg: "Email sent",
      status: "success",
    });
  }
});

const forgotPassword = catchAsync(async (req, res, next) => {
  const email = req.params.email;
  const token = req.params.token;

  const company = await Company.findOne({ email });

  if (!company) {
    return res.status(404).json({
      data: [],
      msg: "Company not found",
      status: "error",
    });
  } else {
    const { password } = req.body;

    const decode = JWT.verify(token, company.seckey);
    const new_secret = String(company.seckey) + String(company.password); // Create a new secret for the user token to use the reset link only Once
    const hashed_new_secret = await bcrypt.hash(new_secret, saltRounds);
    const newtoken = JWT.sign(
      {
        // Creating a new secret for the corresponding user
        user: { email: email },
      },
      hashed_new_secret
    );

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const updatedData = await Company.findByIdAndUpdate(company._id, {
      password: hashedPassword,
      token: newtoken,
      seckey: hashed_new_secret,
    });

    if (updatedData) {
      return res.status(200).json({
        data: [],
        msg: "Password changed successfully",
        status: "success",
      });
    } else {
      return res.status(500).json({
        data: [],
        msg: "Server error",
        status: "error",
      });
    }
  }
});

const changeCompanyPassword = catchAsync(async (req, res) => {
  const userEmail = req.user.email;

  const user = await Company.findOne({ email: userEmail }); // finding company in the DB.

  const old_pass = req.body.password; //Old Password in the request body
  const new_pass = req.body.new_password; //New Password in the request body
  const confirm_pass = req.body.confirm_password; //Confirm new Password in the request body

  bcrypt.compare(old_pass, user.password, async (err, result) => {
    // Comparing the old password with the has stored in the DB.
    if (err) {
      // If error return error.
      return res.status(400).json({
        data: [],
        msg: err.message,
        status: "error",
      });
    } else if (!result) {
      // if password not matched
      return res.status(403).json({
        data: [],
        msg: "Incorrect password entered",
        status: "error",
      });
    } else {
      // If password Matched
      if (new_pass === confirm_pass) {
        // If new password matched with confirm password.
        bcrypt.hash(new_pass, saltRounds, async function (err, hash) {
          // Hashing the new password.
          if (err) {
            return res.status(400).json({
              data: [],
              msg: err.message,
              status: "error",
            });
          } else {
            const result = await Company.findByIdAndUpdate(user._id, {
              password: hash,
            }); // Updating the new password in the DB.
            return res.status(200).json({
              data: [],
              msg: "Password updated",
              status: "success",
            });
          }
        });
      } else {
        return res.status(401).json({
          data: [],
          msg: "the new password does not match with confirm password.",
          status: "error",
        }); // If new password not matched with confirm password.
      }
    }
  });
});

const getAllJobsForCompany = catchAsync(async (req, res) => {
  const company_id = req.user._id;
  const all_jobs = await Jobs.aggregate([
    { $match: { company: mongoose.Types.ObjectId(company_id) } },
    {
      $project: {
        company: 1,
        job_designation: 1,
        status: 1,
        application_deadline: 1,
        registered_students: {
          $size: "$cvs",
        },
      },
    },
  ]);

  await Jobs.populate(all_jobs, { path: "company" });

  const jobDetails = all_jobs.map((ele) => {
    return {
      _id: ele._id,
      //company: ele.company,
      status: ele.status,
      job_designation: ele.job_designation,
      registered_students: ele.registered_students,
    };
  });
  return res.status(200).json({
    msg: "Fetched Successfully",
    status: "success",
    data: jobDetails,
  });
});

/***
 *  Admin Routes for companies
 */
const getCompanyById = catchAsync(async (req, res) => {
  const id = req.params.id;
  const company = await Company.findById(id).select("-password");
  if (company) {
    res.status(200).json({
      status: "success",
      msg: "fetched successfully!",
      data: company,
    });
  } else {
    res.status(404).json({
      status: "error",
      msg: "Company Not Found",
      data: [],
    });
  }
});

const getAllCompany = catchAsync(async (req, res) => {
  let page = Number(req.query.page)|| 1;
  let lim = Number(req.query.limit)|| 2500;
  const all_company = await Company.find().select("-password -token -seckey -__v").skip((page-1)*lim).limit(lim);
  
  return res.status(200).json({
    status: "success",
    msg: "fetched successfully!",
    data: all_company,
  });
});

const downLoadCompDetails = catchAsync(async (req, res, next) => {
  let data = req.body.data;
  let companyId = req.body.companyId;
  let filters = {};
  if (companyId) {
    filters = {
      _id: companyId,
    };
  }
  data = data.join(" ");
  var wb = XLSX.utils.book_new();
  var details = await Company.find(filters, data + " -_id")
    .select("-password -token -seckey")
    .lean();
  // const details = await Company.find();
  if (data.includes("first_point")) {
    for (var i = 0; i < details.length; i++) {
      details[i]["First_Point_Name"] = details[i].first_point.full_name;
      details[i]["First_Point_Email"] = details[i].first_point.email;
      details[i]["First_Point_Alt_Email"] = details[i].first_point.alt_email;
      details[i]["First_Point_Contact"] = details[i].first_point.contact;
      delete details[i]["first_point"];
    }
  }

  if (data.includes("second_point")) {
    for (var i = 0; i < details.length; i++) {
      details[i]["Second_Point_Name"] = details[i].second_point.full_name;
      details[i]["Second_Point_Email"] = details[i].second_point.email;
      details[i]["Second_Point_Alt_Email"] = details[i].second_point.alt_email;
      details[i]["Second_Point_Contact"] = details[i].second_point.contact;
      delete details[i]["second_point"];
    }
  }
  var temp = JSON.stringify(details);
  temp = JSON.parse(temp);
  var ws = XLSX.utils.json_to_sheet(temp);

  var down = `./uploads/downloadData/company_data_${Date.now()}.xlsx`;
  XLSX.utils.book_append_sheet(wb, ws, "Sheet 1");
  XLSX.writeFile(wb, down);
  res.download(down);
});


const getCVCompany = catchAsync(async (req, res) => {
    
    const jobDetails = await Jobs.findById(req.params.jobId).populate("cvs");
    if (!jobDetails) {
      return res.status(404).json({
        status: "error",
        msg: "JAF details not found",
        data: {
          job: "Not Found",
        },
      });
    }
    // console.log(req.user, jobDetails.company)
    if (req.user._id.toString() !== jobDetails.company.toString()) {
      return res.status(403).json({
        status: "error",
        msg: "The job listing is not from this company!",
        data: {},
      });
    }

    const cv_data = jobDetails.cvs.find(
      (ele) => ele._id.toString() === req.params.cvId
    );
    
    const studentDetails = await Student.findById(cv_data.student);
    const filepath = studentDetails.cv[cv_data.type];
    
    res.contentType("application/pdf");
    got.stream(filepath).pipe(res);

});







export {
  register,
  changeCompanyPassword,
  sendResetPasswordLink,
  forgotPassword,
  getAllJobsForCompany,
  getCompanyById,
  downLoadCompDetails,
  getAllCompany,
  getCVCompany
};
