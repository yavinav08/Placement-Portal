import { randomUUID } from "crypto";
import multer from "multer";
import path from "path";
//Helper
const fileSaveCb = function (req, file, cb) {
  const uniqueSuffix =
    Date.now() +
    "-" +
    Math.round(Math.random() * 1e9) +
    randomUUID() +
    path.extname(file.originalname);
  cb(null, file.fieldname + "-" + uniqueSuffix);
};

//Storages

export const studentStorageDS = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/studentData/");
  },
  filename: fileSaveCb,
});

export const shortListStorageDS = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/shortListData/");
  },
  filename: fileSaveCb,
});

export const resultStorageDS = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/resultData/");
  },
  filename: fileSaveCb,
});

export const waitListStorageDS = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/waitListData/");
  },
  filename: fileSaveCb,
});

export const jdStorageDS = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/jobs/");
  },
  filename: fileSaveCb,
});

export const cvStorageDS = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/cv/");
  },
  filename: fileSaveCb,
});

export const companyStorageDS = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/company/");
  },
  filename: fileSaveCb,
});

export const announcementStorageDS = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/announcements/");
  },
  filename: fileSaveCb,
});
