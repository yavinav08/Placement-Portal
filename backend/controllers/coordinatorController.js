import catchAsync from "../errorHandler/catchAsync.js";
import Announcement from "../models/announcement.js";
import Student from "../models/student.js";
import Job from "../models/job.js";
import Company from "../models/company.js";
import AdminData from "../models/admin.js";

export const coordinatorHome = catchAsync(async (req, res, next) => {
  const [adminData, companies, jobs, students, totaljobs, announcements] =
    await Promise.all([
      AdminData.findOne().populate("coordinators.savedAnnouncements"),
      Company.find({}),
      Job.find({ status: "Approved" }),
      Student.find({}),
      Job.find({}),
      Announcement.find({}).sort("-createdAt").limit(2),
    ]);

  let coordinators = adminData.coordinators;
  const savedAnnounments = coordinators.find(
    (el) => el.email === req.user.email
  );

  return res.status(200).json({
    status: "success",
    msg: "Fetched successfully",
    data: {
      jobs_approved: jobs.length,
      companies: companies.length,
      students: students.length,
      announcements: announcements,
      savedAnnouncements: savedAnnounments.savedAnnouncements.slice(-2) || [],
      totaljobs: totaljobs.length,
    },
  });
});

const getCoordinators = catchAsync(async (req, res) => {
  let data = (await AdminData.findOne())?.coordinators;
  return res.status(200).json({
    status: "success",
    data: data,
    msg: "Fetched successfully",
  });
});

const getAllEmails = async (req, res, next) => {
  let emails = (await AdminData.findOne())?.emails;

  return res.status(200).json({
    status: "success",
    data: emails,
    msg: "Fetched Successfully",
  });
};

export { getCoordinators, getAllEmails };
