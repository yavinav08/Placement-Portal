/***
 * File Controller is depracted for now can be used in future if need arises 


import Jobs from "../models/job.js";
import Announcement from "../models/announcement.js";
import * as fs from "fs";
import got from 'got';

const getDocument = async (req, res, next) => {
  // check access
  try {
    const jobId = req.params.jobId;
    const fileType = req.params.file;

    const jobDetails = await Jobs.findById(jobId);

    let filepath = "";
    if (fileType === "bond") {
      // getfilepath
      filepath = jobDetails.bond_details.bond_document;

      if (!filepath) {
        return res.status(404).json({
          status: "error",
          data: {
            bond_document: "Not Found",
          },
          msg: "Bond Document Not Found!",
        });
      }
    } else if (fileType === "salary") {
      filepath = jobDetails.salary.salary_structure;

      if (!filepath) {
        return res.status(404).json({
          status: "error",
          data: {
            salary_structure: "Not Found",
          },
          msg: "Salary Structure Not Found!",
        });
      }
    } else if (fileType === "description") {
      filepath = jobDetails.job_description_file;

      if (!filepath) {
        return res.status(404).json({
          status: "error",

          msg: "Job Description Not Found!",
          data: {
            job_description: "Not Found",
          },
        });
      }
    } else {
      return res.status(404).json({
        status: "error",
        data: [],
        msg: "Document not found!",
      });
    }

    if (filepath) {
      res.contentType("application/pdf");
      got.stream(url).pipe(res)
    } else {
      res.status(404).json({
        status: "error",
        data: {
          filepath: "Not Found",
        },
        msg: "File not found. Please upload the file again or contact coordinator.",
      });
    }
  } catch (err) {
    return res.status(500).json({
      status: "error",
      msg: "Server Error",
      data: {
        error: err,
      },
    });
  }
};

const getAnnouncementFile = async (req, res, next) => {
  try {
    const announcementDetails = await Announcement.findById(
      req.params.id
    ).populate("attachments");
    const fileId = req.params.fileId;

    const attachmentDetails = announcementDetails.attachments.filter(
      (ele) => ele._id.toString() === fileId
    );
    if (attachmentDetails.length === 0) {
      return res.status(404).json({
        data: [],
        status: "error",
        message: "Attachment not found!",
      });
    }
    const filepath = attachmentDetails[0].path;
    if (filepath) {
    
      res.contentType("application/pdf");
      got.stream(filepath).pipe(res);
    } else {
      res.status(404).json({
        status: "error",
        data: {
          filepath: "Not Found",
        },
        msg: "File not found. Please upload the file again or contact coordinator.",
      });
    }
  } catch (err) {
    return res.status(500).json({
      status: "error",
      msg: "Server Error",
      data: {
        error: err,
      },
    });
  }
};

export { getDocument, getAnnouncementFile };

**/
