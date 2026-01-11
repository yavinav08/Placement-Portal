import { randomUUID } from "crypto";
import { MulterAzureStorage } from "multer-azure-blob-storage";
import path from "path";
///Credentials
const accessKey =
  "gRn/DdZmHJO9gDb3utSMR416n0OFR0ccIx3EBJ97HAVtpghTkbpiunhm9jwnZZA9NGMz6gUqfTkY+AStMsu1wg==";
const accountName = "tnpiitgstorage";

//resolver

const fileSaveCb = function (req, file) {
  const uniqueSuffix =
    file.fieldname +
    "-" +
    Date.now() +
    "-" +
    Math.round(Math.random() * 1e9) +
    randomUUID() +
    path.extname(file.originalname);

  return uniqueSuffix;
};

const resolveBlobName = (req, file) => {
  return new Promise((resolve, reject) => {
    const blobName = fileSaveCb(req, file);
    resolve(blobName);
  });
};

//Container Storages
export const jdStorageAZ = new MulterAzureStorage({
  accessKey,
  containerName: "jobs",
  containerAccessLevel: "blob",
  urlExpirationTime: 60 * 24 * 365,
  accountName,
  blobName: resolveBlobName,
});

export const cvStorageAZ = new MulterAzureStorage({
  accessKey,
  containerName: "cvs",
  containerAccessLevel: "blob",
  urlExpirationTime: 60 * 24 * 365,
  accountName,
  blobName: resolveBlobName,
});

export const companyStorageAZ = new MulterAzureStorage({
  accessKey,
  containerName: "companydesc",
  containerAccessLevel: "blob",
  urlExpirationTime: 60 * 24 * 365,
  accountName,
  blobName: resolveBlobName,
});

export const announcementStorageAZ = new MulterAzureStorage({
  accessKey,
  containerName: "announcements",
  containerAccessLevel: "blob",
  urlExpirationTime: 60 * 24 * 365,
  accountName,
  blobName: resolveBlobName,
});
