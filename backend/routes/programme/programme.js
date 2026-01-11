import express from "express";
import {
  getProgrammes,
  addProgramme,
  deleteProgramme,
} from "../../controllers/programmeContoller.js";
import { adminAuth } from "../../middlewares/Authenticated.js";
import fetchAndAddUser from "../../middlewares/fetchAndAddUser.js";
const router = express.Router();

router.use(fetchAndAddUser);
router.route("/").get(getProgrammes).post(adminAuth, addProgramme);

router.route("/:id").delete(adminAuth, deleteProgramme);
export default router;
