import { adminAuth } from "../../middlewares/Authenticated.js";
import { getAllDeadlinesForStudent } from "../../controllers/calendarController.js";
import { getAllDeadlines, addCustomDeadline,deleteCustomDeadline,updateCustomDeadline } from "../../controllers/calendarController.js";
import express from "express";
const router = express.Router();


router.get("/getAllDeadlines",adminAuth,getAllDeadlines);
router.post("/addCustomDeadline",adminAuth,addCustomDeadline);
router.delete("/deleteCustomDeadline",adminAuth,deleteCustomDeadline);
router.put("/updateCustomDeadline",adminAuth,updateCustomDeadline);

router.get("/deadlinesForStudent",getAllDeadlinesForStudent);

export default router;