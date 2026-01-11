import express from "express";
import * as adminController from "../../controllers/studentAdminController.js";
import {shortListUpload,waitListUpload } from "../../multerUpload/uploadMiddlewares.js";

const router = express.Router();
import {
  register,
  getCompanyById,
  getAllCompany,
  sendResetPasswordLink,
  forgotPassword,
  downLoadCompDetails,
  getAllJobsForCompany,
  getCVCompany,
} from "../../controllers/companyController.js";

import { companyAuth, adminAuth } from "../../middlewares/Authenticated.js";

//ADMIN
router.post("/downloadcompanyDetails", adminAuth, downLoadCompDetails); // admin
router.get("/get-company/all", adminAuth, getAllCompany); // admin
router.get("/get-company/:id", adminAuth, getCompanyById); // admin

//COMPANY
router.post("/register", register);
router.get("/getAllJobsForCompany", companyAuth, getAllJobsForCompany); // admin
router.put("/reset-password/:email/:token", forgotPassword);
router.post("/reset-password", sendResetPasswordLink);
router.put("/shortListUpload/:jobId",companyAuth,shortListUpload.single("file"), adminController.uploadShortList);
router.put("/waitListUpload/:jobId",companyAuth,waitListUpload.single("file"), adminController.uploadWaitList);
// router.get("/cv/:jobId/:cvId", getCVCompany)

export default router;
