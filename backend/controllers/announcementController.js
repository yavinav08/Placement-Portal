import mongoose from "mongoose";
import Announcements from "../models/announcement.js";
import multer from "multer";
import { userModel } from "../middlewares/fetchAndAddUser.js";
import catchAsync from "../errorHandler/catchAsync.js";
import { sendEmailWithHtml } from "./emailController.js";
import { getHtmlForAnnouncements } from "../utility/emailHtml.js";
import { announcementUpload } from "../multerUpload/uploadMiddlewares.js";
import getFileUrl from "../multerUpload/getFileUrl.js";
import AdminData from "../models/admin.js";
import { APIError } from "../errorHandler/Errors.js";

const getAnnouncements = catchAsync(async (req, res, next) => {
  const userRole = req.userRole;
  let announcements;
  const model = userModel[userRole];
  if (userRole == "student") {
    const userData = await model.populate(req.user, {
      path: "personalAnnouncements savedAnnouncements",
    });
    announcements = userData.personalAnnouncements.concat(
      userData.savedAnnouncements
    );

    const allAnnouncements = await Announcements.find({ sendToAll: true });
    let branchAnnouncements = [];
    if (userData.major) {
      branchAnnouncements = branchAnnouncements.concat(
        await Announcements.find({
          branches: userData.major,
        })
      );
    }
    if (userData.minor) {
      branchAnnouncements = branchAnnouncements.concat(
        await Announcements.find({
          branches: userData.minor,
        })
      );
    }
    announcements = announcements.concat(allAnnouncements);
    announcements = announcements.concat(branchAnnouncements);
    const announcementsIds = [
      ...new Set(announcements.map((el) => el._id.toString())),
    ];
    announcements = announcementsIds.map((el) =>
      announcements.find((a) => a._id.toString() === el)
    );

    announcements.sort((a, b) => b.createdAt - a.createdAt);
  } else {
    announcements = await Announcements.find({}).sort("-createdAt");
  }

  return res.status(200).json({
    data: announcements,
    status: "success",
    msg: "Announcements fetched successfully!",
  });
});

const postAnnouncement = catchAsync(async (req, res, next) => {
  announcementUpload(req, res, async function (err) {
    if (err) {
      throw new APIError("Upload Error", 400, "Error In Data Upload", true);
    } else {
      let announcement_data = await Announcements.create(req.body);

      const emails = announcement_data.email_alias.split(",");
      const emailMaps = (await AdminData.findOne())?.emails;
      const es = emailMaps.filter((el) => !!emails.find((e) => e === el.email));

      let find = false;
      for (let i = 0; i < es.length; i++) {
        const email = es[i];
        find = true;
        announcement_data.branches = announcement_data.branches.concat(
          email.programmes
        );
      }
      if (announcement_data.branches.length === 0 && find)
        announcement_data.sendToAll = true;
      await announcement_data.save();

      // If there is files present, handle it differently
      if (req.files && req.files.length > 0) {
        const attachments = [];
        const files = req.files;

        for (const file of files) {
          const attachment_data = {
            path: getFileUrl(file),
            filename: file.originalname,
          };
          attachments.push(attachment_data);
          //announcement_data.attachments.push(attachment_data._id);
        }
        // console.log(attachments);
        announcement_data.attachments=attachments;
        await announcement_data.save();

        sendEmailWithHtml(
          announcement_data.email_alias,
          getHtmlForAnnouncements(
            announcement_data.description,
            announcement_data.subject
          ),
          announcement_data.subject,
          attachments
        );

        return res.status(200).json({
          status: "success",
          data: await announcement_data.populate("attachments"),
          message: "Successfully posted announcement",
        });
      } else {
        sendEmailWithHtml(
          announcement_data.email_alias,
          getHtmlForAnnouncements(
            announcement_data.description,
            announcement_data.subject
          ),
          announcement_data.subject
        );
        return res.status(200).json({
          status: "success",
          data: announcement_data,
          message: "Successfully posted announcement",
        });
      }
    }
  });
});

const saveAnnouncement = catchAsync(async (req, res) => {
  const model = userModel[req.userRole];
  const announcement = await Announcements.findById(req.params.id);
  const user = req.user;
  if (!announcement) {
    return res.status(404).json({
      status: "error",
      data: {
        announcements: req.params.id,
      },
      message: "Announcement does not exist",
    });
  }

  if (user.savedAnnouncements.includes(req.params.id)) {
    return res.status(200).json({
      status: "success",
      data: announcement,
      message: "Announcement already exists",
    });
  }

  user.savedAnnouncements.push(req.params.id);
  if (req.userRole !== "admin") {
    await user.save();
  } else {
    const adminData = await AdminData.findOne();

    adminData.coordinators = adminData.coordinators.map((el) => {
      if (el.email === user.email) {
        el.savedAnnouncements = user.savedAnnouncements;
      }
      return el;
    });
    await adminData.save();
  }
  return res.status(200).json({
    status: 200,
    data: announcement,
    message: "Announcement Saved",
  });
});

const removeSavedAnnouncement = catchAsync(async (req, res) => {
  let user = req.user;
  user.savedAnnouncements = user.savedAnnouncements.filter(
    (object) => !object.equals(mongoose.Types.ObjectId(req.params.id))
  );

  if (req.userRole !== "admin") {
    await user.save();
  } else {
    const adminData = await AdminData.findOne();
    adminData.coordinators = adminData.coordinators.map((el) => {
      if (el.email === user.email) {
        el.savedAnnouncements = user.savedAnnouncements;
      }
      return el;
    });
    adminData.save();
  }

  return res.status(200).json({
    status: "success",
    data: [],
    message: "Announcement Removed successfully",
  });
});

const getSavedAnnouncements = catchAsync(async (req, res) => {
  const announcements = await Announcements.find({
    _id: req.user.savedAnnouncements,
  });
  return res.status(200).json({
    status: "success",
    data: announcements,
    msg: "Fetched saved announcements successfully",
  });
});

const getAnnouncementById = catchAsync(async (req, res, next) => {
  const announcement = await Announcements.findById(req.params.id).populate(
    "attachments"
  );
  if (!announcement) {
    return res.status(404).json({
      status: "error",
      msg: "Could not find announcement with the given id!",
      data: {
        id: "Not Found",
      },
    });
  }

  return res.status(200).json({
    status: "success",
    msg: "Announcement retrieved successfully",
    data: announcement,
  });
});

export {
  getAnnouncements,
  postAnnouncement,
  saveAnnouncement,
  getSavedAnnouncements,
  removeSavedAnnouncement,
  getAnnouncementById,
};
