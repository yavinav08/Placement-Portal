import Student from "../models/student.js";
import Company from "../models/company.js";
import AdminData from "../models/admin.js";
import logger from "../config/logger.js";

export const userModel = {
  student: Student,
  company: Company,
};

const fetchAndAddUser = async (req, res, next) => {
  // req.user._id = '62ff812cd91ee493bdac1b42';
  // req.user.role = 'student';
  if (!req.user) {
    logger.error(`Unauthorized Access | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    return res.status(401).json({
      status: "error",
      msg: "Unauthorized",
      data: [],
    });
  }
  if (req.user.role === "admin") {
    let coordinators = (await AdminData.findOne())?.coordinators;
    req.userRole = req.user.role;
    req.user = coordinators.find((el) => el.email === req.user.email);
    req.user.role = req.userRole;
    logger.info(`Access | Cordinator | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    return next();
  }
  const model = userModel[req.user.role];
  req.userRole = req.user.role;
  req.user = await model.findById(req.user._id);
  if (!req.user) {
    logger.error(`Unauthorized Access by unregistered email | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
    return res.status(401).json({
      status: "error",
      msg: "Unauthorized ! Please login again",
      data: [],
    });
  }
  req.user.role = req.userRole;
  logger.info(`Access | ${req.user.email} | ${req.ip} | ${req.path} | ${req.method}`);
  next();
};

export default fetchAndAddUser;
