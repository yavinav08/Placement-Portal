import express from "express";
const router = express.Router();
import * as slotspotController from "../../controllers/slotspotController.js";
import { validUser, adminAuth } from "../../middlewares/Authenticated.js";
router.use(validUser);
router.route("/").get(slotspotController.getallSlotSpots);

router.route("/current").get(slotspotController.getCurrentSlotSpot);
router.use(adminAuth);
router.route("/createSlot").post(slotspotController.addSlot);
router.route("/deleteSlot/:id").delete(slotspotController.deleteSlot);
router.route("/updateSlot/:id").put(slotspotController.updateSlot);
export default router;
