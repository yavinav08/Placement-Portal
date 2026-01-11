import Student from "../models/student.js";
import multer from "multer";
import { checkGreaterThanEqualToday } from "../utility/checkDateGreater.js";
import { cvUpload } from "../multerUpload/uploadMiddlewares.js";
import getFileUrl from "../multerUpload/getFileUrl.js";
import catchAsync from "../errorHandler/catchAsync.js";
import { APIError } from "../errorHandler/Errors.js";
import errorResponder from "../errorHandler/errorMiddleWares.js";
import AdminData from "../models/admin.js";
import * as Sentry from "@sentry/node";
import { checkUrlType } from "./studentController.js";

const cvUploadStudent = catchAsync(async (req, res) => {
  cvUpload(req, res, async function (err) {
    if (err) {
      // Sentry.captureException(err);
      throw new APIError( 
        "Upload Error",
        400,
        "Something went wrong while uploading Data"
      );
    }

    try {
      let studentId = req.user._id;
      var type = req.params.type;
      var student = await Student.findById(studentId);
      const today = new Date();
      const deadline = (await AdminData.findOne())?.deadline;

      if (
        !checkGreaterThanEqualToday(deadline.resume_deadline) ||
        !deadline.accept_resume
      ) {
        return res.status(403).json({
          status: "success",
          msg: "Deadline has passed!",
          data: {
            curtime: today.getTime(),
            resume_deadline: deadline.resume_deadline.getTime(),
            accept_resume: deadline.accept_resume,
          },
        });
      }
      student.cv[type] = getFileUrl(req.file);
      await student.save();
      res.status(200).send({
        status: "success",
        data: student,
        msg: "Uploaded Successfully!",
      });
    } catch (err) {
      return errorResponder(err);
    }
  });
});
const driveUploadStudent = catchAsync(async(req,res)=>{
  try {
    let studentId = req.user._id;
    var student = await Student.findById(studentId);
    const today = new Date();
    const deadline = (await AdminData.findOne())?.deadline;

    if (
      !checkGreaterThanEqualToday(deadline.resume_deadline) ||
      !deadline.accept_resume
    ) {
      return res.status(403).json({
        status: "success",
        msg: "Deadline has passed!",
        data: {
          curtime: today.getTime(),
          resume_deadline: deadline.resume_deadline.getTime(),
          accept_resume: deadline.accept_resume,
        },
      });
    }
       student.cv["drive_Link"] = req.body.url;
      //  const result = await checkUrlType(student.cv["drive_Link"]).then((res)=>{
      //     return Boolean(res) 
      //  })
      // Overidding url check now. Will add this in later release.
      const result = true;
       if(result){
        await student.save();
        res.status(200).send({
          status: "success",
          data: student,
          msg: "Uploaded Successfully!",
        });
       }
       else{
          res.status(404).send({
          status: "error",
          data: result,
          msg: "Upload failed!",
        });
       }
  } catch (err) {
    return errorResponder(err);
  }
});

const portfoliodriveUploadStudent = catchAsync(async(req,res)=>{
  try {
    let studentId = req.user._id;
    var student = await Student.findById(studentId);
    const today = new Date();
    const deadline = (await AdminData.findOne())?.portfolio_deadline;

    if (
      !checkGreaterThanEqualToday(deadline.resume_deadline) ||
      !deadline.accept_resume
    ) {
      return res.status(403).json({
        status: "success",
        msg: "Deadline has passed!",
        data: {
          curtime: today.getTime(),
          resume_deadline: deadline.resume_deadline.getTime(),
          accept_resume: deadline.accept_resume,
        },
      });
    }
       student.cv["portfolio_Link"] = req.body.url;
      //  const result = await checkUrlType(student.cv["drive_Link"]).then((res)=>{
      //     return Boolean(res) 
      //  })
      // Overidding url check now. Will add this in later release.
      const result = true;
       if(result){
        await student.save();
        res.status(200).send({
          status: "success",
          data: student,
          msg: "Portfolio Drive Link Uploaded Successfully!",
        });
       }
       else{
          res.status(404).send({
          status: "error",
          data: result,
          msg: "Upload failed!",
        });
       }
  } catch (err) {
    return errorResponder(err);
  }
});
export { cvUploadStudent,driveUploadStudent, portfoliodriveUploadStudent };