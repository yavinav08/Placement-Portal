import express from "express";
import { adminAuth, admiOrCompanyAuth } from "../middlewares/Authenticated.js";
const router = express.Router();
import { dirname } from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


router.use(
  "/downloadData",
  express.static(__dirname + "/../uploads/downloadData")
);
router.use(
  "/jobCVs",
  admiOrCompanyAuth,
  express.static(__dirname + "/../uploads/jobCVs")
);
router.use(
  "/studentData",
  adminAuth,
  express.static(__dirname + "/../uploads/studentData")
);
router.use(
  "/shortListData",
  adminAuth,
  express.static(__dirname + "/../uploads/shortListData")
);


router.use("/cv", express.static(__dirname + "/../uploads/cv"));
router.use("/jobs", express.static(__dirname + "/../uploads/jobs"));
router.use("/company", express.static(__dirname + "/../uploads/company"));
router.use("/announcements", express.static(__dirname + "/../uploads/announcements"));

export default router;
