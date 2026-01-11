import Student from "../models/student.js";
import jwt from "jsonwebtoken";
import Company from "../models/company.js";
import { jwtConfig } from "../config/jwtStrategy.js";
import AdminData from "../models/admin.js";
import { logger } from "../errorHandler/Logger.js";

function getProvider(req, res) {
  logger.info("Auth intiated");
}

const successFunction = async (req, res) => {
  // Create and sign json web token with the user as payload
  const token = await jwt.sign(
    {
      user: {
        _id: req.user._id,
        email: req.user.email,
        role: req.user.role === "coordinator" ? "admin" : "student",
        roll_number: req.user.roll_number,
      },
    },
    jwtConfig.jwt.secretOrKey,
    jwtConfig.jwt.options
  );

  res.cookie("jwt", token, jwtConfig.jwt.cookie);
  res.redirect(process.env.AUTH_REDIRECT + req.user.role);
};

const logout = (req, res, next) => {
  if (req.user) {
    res.clearCookie("jwt");
    try {
      req.logout(function (err) {
        if (err) {
          logger.error("Error", err);
        }
      });
    } catch (err) {
      logger.error("Error", err);
    }
    res.json({ isLoggedIn: false });
  }
};

const getUserProfile = async (req, res, next) => {
  const adminData = await AdminData.findOne();
  const deadlines = adminData?.deadline;
  if (req.user) {
    const role = req.user.role;
    if (role === "student") {
      const studentData = await Student.findOne({
        email: req.user.email,
      })
        .populate("major")
        .populate("minor");

      if (!studentData) {
        return res.status(401).json({
          data: {
            isLoggedIn: false,
          },
          msg: "Not logged in",
          status: "error",
        });
      }
      return res.status(200).json({
        data: {
          ...studentData.toObject(),
          deadlines,
        },
        role: "student",
      });
    } else if (role === "admin") {
      const studentData = adminData?.coordinators.find(
        (el) => el.email === req.user.email
      );
      if (!studentData) {
        return res.status(401).json({
          data: {
            isLoggedIn: false,
          },
          msg: "Not logged in",
          status: "error",
        });
      }
      return res.status(200).json({
        data: {
          ...studentData.toObject(),
          deadlines,
        },
        role: "coordinator",
      });
    } else if (role === "company") {
      const companyData = await Company.findOne({ email: req.user.email });
      if (!companyData) {
        return res.status(401).json({
          data: {
            isLoggedIn: false,
          },
          msg: "Not logged in",
          status: "error",
        });
      }
      return res.status(200).json({
        data: companyData,
        role: "company",
      });
    }
  } else
    return res.status(401).json({
      data: {
        isLoggedIn: false,
      },
      msg: "Not logged in",
      status: "error",
    });
};

export { getProvider, successFunction, logout, getUserProfile };
