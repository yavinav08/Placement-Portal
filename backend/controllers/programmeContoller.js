import Programmes from "../models/programme.js";
import catchAsync from "../errorHandler/catchAsync.js";

const getProgrammes = catchAsync(async (req, res) => {
  const programmeDetails = await Programmes.find();
  return res.status(200).json({
    status: "success",
    msg: "Programme Details fetched Successfully",
    data: programmeDetails,
  });
});

const addProgramme = catchAsync(async (req, res, next) => {
  const programme = await Programmes.create(req.body);

  return res.status(201).json({
    status: "success",
    msg: "Programme Added Successfully",
    data: programme,
  });
});

const deleteProgramme = catchAsync(async (req, res) => {
  await Programmes.findByIdAndDelete(req.params.id);
  return res.status(200).json({
    data: {
      programmedId: req.params.id,
    },
    msg: "Programme Deleted!!",
    status: "success",
  });
});

export { getProgrammes, addProgramme, deleteProgramme };
