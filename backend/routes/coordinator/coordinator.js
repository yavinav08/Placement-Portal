import express from "express";
import { approveJob} from "../../controllers/jobController.js";
import { adminAuth } from "../../middlewares/Authenticated.js";
import fetchAndAddUser from "../../middlewares/fetchAndAddUser.js";
import {
  coordinatorHome,
  getCoordinators,
  getAllEmails,
} from "../../controllers/coordinatorController.js";

const router = express.Router();

router.route("/approve/:jobId").all(adminAuth).put(approveJob);

router.route("/home").all(adminAuth).get(coordinatorHome);

router.route("/").get(fetchAndAddUser, getCoordinators);

router.route("/emails").all(adminAuth).get(getAllEmails);
export default router;
