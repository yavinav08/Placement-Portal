import express from "express";
import studentRouter from "./student/student.js";
import authRouter from "./auth/index.js";
import jobRouter from "./job/job.js";
import annRouter from "./announcement/announcement.js";
import progRouter from "./programme/programme.js";
import slotspotRouter from "./slotspot/slotspot.js";
import companyRouter from "./company/company.js";
import studAdminRouter from "./student/admin.js";
import coordinatorRouter from "./coordinator/coordinator.js";
import queryRouter from "./query/query.js";
import fileRouter from "./fileRouter.js";
import callendarRouter from "./calendar/calendar.js";
import passport from "passport";
import { passportJWTConfig } from "../config/jwtStrategy.js";
import { logger } from "../errorHandler/Logger.js";

const router = express.Router();

const IS_DISK_UPLOAD = process.env.STORAGE_TYPE === "disk";
const IS_DEV = process.env.NODE_ENV === "development";

router.get("/", (req, res) => {
  res.json({
    message: "Welcome to placement portal!!",
  });
});

passportJWTConfig(passport);

function authorized(request, response, next) {
  passport.authenticate("jwt", { session: false }, async (error, token) => {
    if (error) {
      next(error);
    }
    request.user = token;
    next();
  })(request, response, next);
}

router.use("/*", authorized);
if (IS_DISK_UPLOAD) {
  logger.info("Using Disk storage");
  router.use("/uploads", fileRouter);
}
router.get("/verifyLogin", (req, res) => {
  let user = req.user;
  if (user) {
    user = {
      ...user,
      role: user.role == "admin" ? "coordinator" : user.role,
    };
  }
  return res.status(200).json({
    isLoggedIn: user,
  });
});
router.use("/auth", authRouter);
router.use("/student/admin", studAdminRouter);
router.use("/student", studentRouter);
router.use("/job", jobRouter);
router.use("/query", queryRouter);
router.use("/announcement", annRouter);
router.use("/company", companyRouter);
router.use("/programme", progRouter);
router.use("/coordinator", coordinatorRouter);
router.use("/slotspot",slotspotRouter);
router.use("/calendar", callendarRouter);
router.all("/*", (req, res, next) => {
  logger.debug(`Can't find ${req.originalUrl} on this server!`);
  res.status(404).json({
    status: "Failure",
    msg: `Can't find requested resource!`,
  });
});
export default router;
