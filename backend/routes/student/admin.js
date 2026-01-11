import express from "express";
const router = express.Router();
import * as adminController from "../../controllers/studentAdminController.js";
import { adminAuth } from "../../middlewares/Authenticated.js";
import { studentDataUpload, shortListUpload, resultUpload, waitListUpload } from "../../multerUpload/uploadMiddlewares.js";

// to-do -> fix cv stuff for admin side
router.use(adminAuth);


router
  .route("/studentDataUpload")
  .post(studentDataUpload.single("file"), adminController.uploadStudentData);

router
  .route("/shortListUpload/:jobId")
  .put(shortListUpload.single("file"), adminController.uploadShortList);

router
  .route("/resultUpload/:jobId")
  .put(resultUpload.single("file"), adminController.uploadResult);

router
  .route("/waitListUpload/:jobId")
  .put(waitListUpload.single("file"), adminController.uploadWaitList);

router
  .route("/dropDownJobResults/:jobId")
  .put(adminController.dropDownJobResults);

router
  .route("/")
  .get(adminController.getAllStudents);

router
  .route("/profile/:id")
  .get(adminController.getProfile)
  .put(adminController.updateProfile);

router
  .route("/deadline/update")
  .put(adminController.updateDeadline);

router
  .route("/downloadstudentDetails")
  .post(adminController.downLoadStudDetails);

router
  .route("/getSelectedStudentsData")
  .get(adminController.getSelectedStudentsData)
  .post(adminController.getSelectedStudentsData);

router
  .route("/getStudentsDataUnselected")
  .get(adminController.getStudentsDataUnselected)
  .post(adminController.getStudentsDataUnselected);

router
  .route("/fixDisabilityStatus")
  .get(adminController.fixDisabilityStatus);

router
  .route("/fixPrefrenceList_bhfoi_4wu_3")
  .get(adminController.fill_empty_pref_list);

router
  .route("/incrementProfileCount")
  .get(adminController.incrementProfileCount);

router
  .route("/list/download")
  .get(adminController.downloadPreferenceLists);

export default router;
