import Job from "../models/job.js";
import catchAsync from "../errorHandler/catchAsync.js";
import { checkIsJobEligible } from "../controllers/jobController.js";
import logger from "../config/logger.js";

const checkJobAccess = catchAsync(async (req, res, next) => {
  const jobId = req.params.jobId;
  if (!req.user) {
    logger.error(`Unauthorized job access attempt | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    return res.status(401).json({
      status: "error",
      msg: "Unuauthorized",
    });
  }

  if (req.user.role === "admin") {
    logger.info(`Authorized job access by cordinator | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    next();
    return;
  }
  const job = await Job.findById(jobId);
  if (req.user.role === "company") {
    if (req.user._id.toString() != job.company.toString()) {
      logger.error(`Unauthorized job access attempt by company trying to see data of different company| ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
      return res.status(403).json({
        status: "error",
        msg: "Not Allowed! Different company data.",
      });
    }
    logger.info(`Authorized job access by company | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    next();
    return;
  }

  const eligible = checkIsJobEligible(
    req.user.major,
    req.user.minor,
    req.user.major_cpi,
    req.user.minor_cpi,
    job
  );

  if (eligible) {
    logger.info(`Authorized job access by student| ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    next();
    return;
  }
  logger.error(`Unauthorized job access attempt by student | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
  return res.status(403).json({
    status: "error",
    msg: "Not Allowed! Not Eligible",
  });
});

export default checkJobAccess;
