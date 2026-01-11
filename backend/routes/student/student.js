import express from "express";
const router = express.Router();
import { getEligibleJobs } from "../../controllers/jobController.js";
import * as StudentController from "../../controllers/studentController.js";
import { cvUploadStudent, driveUploadStudent, portfoliodriveUploadStudent } from "../../controllers/cvController.js";
import { studentAuth } from "../../middlewares/Authenticated.js";
import fetchAndAddUser from "../../middlewares/fetchAndAddUser.js";

router.use(studentAuth);
router.route("/homepage").get(StudentController.studentHomepage);

router
  .route("/profile")
  .all(fetchAndAddUser)
  .put(StudentController.updateProfile);

router
  .route("/CV/:type")

  .post(cvUploadStudent);

router
  .route("/Drive")

  .post(driveUploadStudent);

router
.route("/PortFolioDrive")
.post(portfoliodriveUploadStudent);

router
  .route("/jobsApplied")

  .get(StudentController.jobsAppliedStudent);

router.route("/apply/:id").put(StudentController.applyJob);

router
  .route("/withdraw/:id")

  .put(StudentController.withdrawJob);

router
   .route("/jobStatus")

   .get(StudentController.getAppliedJobStatus);

router
  .route("/appliedJobsSlotwise/:id")
  .get(StudentController.getAppliedJobStatusCurrentSlotWise);
router
  .route("/list")

  .get(StudentController.getPreferenceList)
  .put(StudentController.updatePreferenceList);

router.route("/eligibleJobs").get(getEligibleJobs);

export default router;
