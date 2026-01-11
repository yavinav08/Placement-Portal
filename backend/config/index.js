import dotenv from "dotenv";
dotenv.config();
import * as fs from "fs";
import { logger } from "../errorHandler/Logger.js";

var folders = [
  "company",
  "cv",
  "downloadData",
  "jobCVs",
  "studentData",
  "jobs",
  "announcements",
];
var dir = "./uploads/";
for (let i = 0; i < folders.length; i++) {
  if (!fs.existsSync(dir + folders[i])) {
    fs.mkdirSync(dir + folders[i], { recursive: true }, (err) => {
      logger.error("Error creating folder", err);
    });
  }
}

export const {
  APP_PORT,
  DEBUG_MODE,
  DATABASE_URL,
  SESSION_SECRET,
  JWT_SECRET,
  NODE_ENV,
  AUTH_REDIRECT,
  BASE_URL,
  OAUTH_CALLBACK_BASEURL,
  FD_BASEURL,
} = process.env;
