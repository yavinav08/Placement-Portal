import express from "express";
import {
  getAllJobs,
  getJob,
  postJob,
  updateJob,
  getRegisteredStudents,
  downloadAllRegisteredStudentForJobWithFilter,
  downloadAllJobs,
  approveJob,
  getRegisteredStudent,
  downloadJobCVs,
  getAllPreviousSlotJobs,
  getAllCurrentSlotJobs,
  getJobDaywise,
  sendInfo,
  setInterviewDeadline
} from "../../controllers/jobController.js";

import {
  adminAuth,
  admiOrCompanyAuth,
  companyAuth,
} from "../../middlewares/Authenticated.js";
import checkJobAccess from "../../middlewares/jobAccess.js";
import fetchAndAddUser from "../../middlewares/fetchAndAddUser.js";
import { jdUpload } from "../../multerUpload/uploadMiddlewares.js";

const router = express.Router();

// router
// .route("/getDayWiseJobs/:slotID")
// .all(adminAuth)
// .get(getJobDaywise);

router.use(fetchAndAddUser);

router.get("/getAllCurrSlotJobs",getAllCurrentSlotJobs);

router.get("/getDaywiseJob/:slotID", getJobDaywise);

router.get("/getAllPrevSlotJobs",getAllPreviousSlotJobs)

router.post("/downloadJobs", adminAuth, downloadAllJobs);
router
  .route("/")
  .get(adminAuth, getAllJobs)
  .all(companyAuth)
  .post(
    jdUpload.fields([{ name: "job_description_file", maxCount: 1 }]),
    postJob
  );

router.route("/approve/:jobId").all(adminAuth).put(approveJob);

router.route("/sendInfo/:jobId").all(adminAuth).put(sendInfo);

router
  .route("/:jobId")
  .get(checkJobAccess, getJob)
  .all(admiOrCompanyAuth) //? Only Admin or Company can do 
  .all(checkJobAccess)
  .put(
    jdUpload.fields([
      { name: "job_description_file", maxCount: 1 },
      { name: "bond_details.bond_document", maxCount: 1 },
      { name: "salary.salary_structure", maxCount: 1 },
    ]),
    updateJob
  );

router.use(admiOrCompanyAuth);

router.route("/downloadJobCVs/:jobId").get(checkJobAccess, downloadJobCVs);
router
  .route("/downloadAllReg/:jobId")
  .all(checkJobAccess)
  .post(downloadAllRegisteredStudentForJobWithFilter);

router
  .route("/:jobId/registered/")
  .all(checkJobAccess)
  .get(getRegisteredStudents);

router
  .route("/:jobId/registered/:cvId/")
  .all(checkJobAccess)
  .get(getRegisteredStudent);

router
    .route("/getJob/:jobId")
    .get(getJob)

router
    .route("/interviewUpdate/:jobId")
    .post( setInterviewDeadline)

export default router;
