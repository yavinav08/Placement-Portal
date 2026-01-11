import express from "express";
import {
  getAnnouncements,
  postAnnouncement,
  getSavedAnnouncements,
  saveAnnouncement,
  removeSavedAnnouncement,
  getAnnouncementById,
} from "../../controllers/announcementController.js";
import { adminAuth } from "../../middlewares/Authenticated.js";
import fetchAndAddUser from "../../middlewares/fetchAndAddUser.js";

const router = express.Router();
router.use(fetchAndAddUser);

router.route("/").get(getAnnouncements).post(adminAuth, postAnnouncement);
router.get("/savedAnnouncements", getSavedAnnouncements); //student

router.put("/saveAnnouncement/:id", saveAnnouncement); //student

router.delete("/removeSavedAnnouncement/:id", removeSavedAnnouncement); //student

router.route("/:id").get(getAnnouncementById);

export default router;
