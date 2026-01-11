import dotenv from "dotenv";
import jwt from "jsonwebtoken";

import mongoose from "mongoose";
import express from "express";
const router = express.Router();
import bcrypt from "bcrypt";
import Company from "../models/company.js";

import JWT from "jsonwebtoken";
import { jwtConfig } from "./jwtStrategy.js";
const JWT_SECRET = process.env.JWT_SECRET;

const companyLogin = async (req, res) => {
  // router for the company side to log in
  const email = req.body.email; // Getting email from req.body
  try {
    const user = await Company.findOne({ email: email }); // Finding the user in the DB.
    if (!user) {
      return res.status(400).json({
        data: [],
        msg: "User does not exist",
        status: "error",
      }); // Case: User Doesn't Existed in the DB.
    } else {
      bcrypt.compare(req.body.password, user.password, async (err, result) => {
        // Comparing the password with the hash stored in the DB.
        if (err) {
          // If error return error.
          return res.status(402).json({
            data: [],
            msg: err.message,
            status: "error",
          });
        } else if (!result) {
          // if password not matched
          return res.status(403).json({
            data: [],
            msg: "Incorrect password entered",
            status: "error",
          });
        } else {
          // Create and sign json web token with the user as payload
          const token = await jwt.sign(
            {
              user: {
                _id: user._id,
                email: user.email,
                role: "company",
              },
            },
            jwtConfig.jwt.secretOrKey,
            jwtConfig.jwt.options
          );

          res.cookie("jwt", token, jwtConfig.jwt.cookie);
          return res.status(200).json({
            data: [],
            msg: "Logged in",
            status: "success",
          });
        }
      });
    }
  } catch (err) {
    return res.status(500).json({
      data: [],
      msg: err.message,
      status: "error",
    }); // else sending the error in the response
  }
};

export { companyLogin };
