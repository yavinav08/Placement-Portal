import multer from "multer";
const IS_DISK_UPLOAD = process.env.STORAGE_TYPE === "disk";
import {
  companyStorageAZ,
  jdStorageAZ,
  cvStorageAZ,
  announcementStorageAZ,
} from "./azureUpload.js";

import {
  companyStorageDS,
  jdStorageDS,
  cvStorageDS,
  announcementStorageDS,
  studentStorageDS,
  shortListStorageDS,
  resultStorageDS,
 waitListStorageDS
} from "./diskUpload.js";
import { csvFilter, pdfCsvFilter, pdfFilter } from "./fileFilters.js";

let companyStorage, jdStorage, announcementStorage, cvStorage;

//Select middle ware bas on storage type
if (!IS_DISK_UPLOAD) {
  cvStorage = cvStorageAZ;
  companyStorage = companyStorageAZ;
  jdStorage = jdStorageAZ;
  announcementStorage = announcementStorageAZ;

} else {
  cvStorage = cvStorageDS;
  companyStorage = companyStorageDS;
  jdStorage = jdStorageDS;
  announcementStorage = announcementStorageDS;
}

//Upload middlewares

export const studentDataUpload = multer({
  storage: studentStorageDS,
  limits: { fileSize: 1024 * 1024 * 10 },
  fileFilter: csvFilter,
});

export const shortListUpload = multer({
  storage: shortListStorageDS,
  limits: { fileSize: 1024 * 1024 * 10 },
  fileFilter: csvFilter,
});

export const resultUpload = multer({
  storage: resultStorageDS,
  limits: { fileSize: 1024 * 1024 * 10 },
  fileFilter: csvFilter,
});

export const waitListUpload = multer({
  storage: waitListStorageDS,
  limits: { fileSize: 1024 * 1024 * 10 },
  fileFilter: csvFilter,
});

export const jdUpload = multer({
  storage: jdStorage,
  limits: { fileSize: 1024 * 1024 * 10 },
  fileFilter: pdfFilter,
});

export const cvUpload = multer({
  storage: cvStorage,
  limits: { fileSize: 1024 * 1024 * 10 },
  fileFilter: pdfFilter,
}).single("file");

export const companyUpload = multer({
  storage: companyStorage,
  limits: { fileSize: 1024 * 1024 * 10 },
  fileFilter: pdfFilter,
}).single("companyDescFile");

export const announcementUpload = multer({
  storage: announcementStorage,
  limits: { fileSize: 1024 * 1024 * 10 },
  fileFilter: pdfCsvFilter,
}).array("files");
