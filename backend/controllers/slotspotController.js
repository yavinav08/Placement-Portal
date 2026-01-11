import catchAsync from "../errorHandler/catchAsync.js";
import AdminData from "../models/admin.js";
import SlotSpot from "../models/slotspot.js";

const getallSlotSpots = catchAsync(async (req, res, next) => {
  const spotslots = await SlotSpot.find().select("_id name is_slot priority");

  return res.status(200).json({
    status: "success",
    msg: "All Spot/Slots fetched successfully",
    count: spotslots.length,
    data: spotslots,
  });
});

const getCurrentSlotSpot = catchAsync(async (req, res, next) => {
  const adminData = await AdminData.findOne();
  const currentSlotSpot = await SlotSpot.findById(
    adminData.current_slot_spot
  ).select("_id name is_slot priority");
  return res.status(200).json({
    status: "success",
    msg: "Current Spot/Slot fetched successfully",
    data: currentSlotSpot,
  });
});

const addSlot = catchAsync(async (req, res) => {
  const slot = await SlotSpot.create(req.body);
  return res.status(201).json({
    status: "success",
    msg: "Slot Added Successfully",
    data: slot,
  });
});

const deleteSlot = catchAsync(async (req, res) => {
  await SlotSpot.findByIdAndDelete(req.params.id);
  return res.status(200).json({
    data: {
      slotId: req.params.id,
    },
    msg: "Slot Deleted!!",
    status: "success",
  });
});

const updateSlot = catchAsync(async (req, res) => {
  await SlotSpot.findByIdAndUpdate(req.params.id, req.body, { new: true });
  return res.status(200).json({
    data: {
      slotId: req.params.id,
    },
    msg: "Slot updated!",
    status: "success",
  });
});
export { getallSlotSpots, getCurrentSlotSpot,addSlot,deleteSlot,updateSlot};
