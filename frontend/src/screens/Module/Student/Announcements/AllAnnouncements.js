import React, { useEffect, useState } from "react";
import Spinner from "../../../../components/global/Loading/Spinner";
import { useDispatch } from "react-redux";
import annoucementsApi from "../../../../api/announcementsApi";
import { announcementsActions } from "../../../../redux/slices/announcement/announcementSlice";
import showToast, { showError } from "../../../../utils/showToast";
import { extractDateAndTime } from "../../../../utils/dateAndTime";
import InnerHtml from "../../../../components/global/InnerHtml";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";

export const AnnouncementItem = ({ annoucementData, disable = true }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const addSavedAnnoucement = async () => {
    dispatch(announcementsActions.addSavedAnnoucements(annoucementData));
    try {
      await annoucementsApi.addSavedAnnouncement(annoucementData._id);
      showToast({
        msg: "Successfully saved",
        type: "success",
      });
    } catch (e) {
      showError(e);
    }
  };
  const removeSavedAnnouncement = async () => {
    dispatch(announcementsActions.removeSavedAnnouncement(annoucementData._id));
    try {
      await annoucementsApi.removeSavedAnnouncement(annoucementData._id);
      showToast({
        msg: "Successfully removed from saved announcements",
        type: "success",
      });
    } catch (e) {
      showError(e);
    }
  };
  const onSaveAnnouncement = () => {
    annoucementData.saved ? removeSavedAnnouncement() : addSavedAnnoucement();
  };
  return (
    <div className="flex flex-row border-2  bg-white cursor-pointer">
      <div
        className="bg-blue-700"
        onClick={() => navigate("../Announcements/" + annoucementData._id)}
      >
        <div className="text-blue-700">f</div>
      </div>
      <div className="flex flex-col px-6 py-2 item-stretch w-full">
        <div className="flex flex-row justify-between ">
          <div
            className="w-11/12 self-center text-lg font-semibold text-[#353B47]"
            onClick={() => navigate("../Announcements/" + annoucementData._id)}
          >
            {annoucementData.subject}
          </div>
          <div className="ml-8 flex flex-row-reverse ">
            {!disable && (
              <div>
                {annoucementData.saved ? (
                  <svg
                    width="14"
                    height="19"
                    viewBox="0 0 14 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    onClick={onSaveAnnouncement}
                  >
                    <path
                      d="M1.19045 18.8547C0.694316 19.2117 0.00244141 18.8571 0.00244141 18.2459V3.25C0.00244141 1.45507 1.45752 0 3.25244 0H10.7508C12.5458 0 14.0008 1.45507 14.0008 3.25V18.2459C14.0008 18.8571 13.309 19.2117 12.8128 18.8547L7.00164 14.6738L1.19045 18.8547Z"
                      fill="#626670"
                    />
                  </svg>
                ) : (
                  <svg
                    className="fill-black"
                    width="14"
                    height="19"
                    viewBox="0 0 14 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    onClick={onSaveAnnouncement}
                  >
                    <path
                      d="M1.19045 18.8547C0.694316 19.2117 0.00244141 18.8571 0.00244141 18.2459V3.25C0.00244141 1.45507 1.45752 0 3.25244 0H10.7508C12.5458 0 14.0008 1.45507 14.0008 3.25V18.2459C14.0008 18.8571 13.309 19.2117 12.8128 18.8547L7.00164 14.6738L1.19045 18.8547ZM12.5008 3.25C12.5008 2.2835 11.7173 1.5 10.7508 1.5H3.25244C2.28594 1.5 1.50244 2.2835 1.50244 3.25V16.7824L6.56362 13.141C6.82529 12.9528 7.17798 12.9528 7.43965 13.141L12.5008 16.7824V3.25Z"
                      fill="#626670"
                    />
                  </svg>
                )}
              </div>
            )}
          </div>
        </div>
        <div
          className="md:mt-0 flex text-[#494D57]  text-sm flex-row items-start gap-2 md:gap-6 justify-between"
          onClick={() => navigate("../Announcements/" + annoucementData._id)}
        >
          <div className="self-center font-normal">
            <InnerHtml html={annoucementData.description} ription />
          </div>
          <div className="hidden md:block text-xs">
            {extractDateAndTime(annoucementData.createdAt)?.date}
            {!disable && <p className="text-xs text-blue-700">Read</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

const AllAnnouncements = ({
  allAnnouncementsData,
  isLoading,
  allSavedAnnoucementsData,
}) => {
  let allAnnoucementsDataWithSavedField = [];

  const checkAnnouncementExists = () => {
    if (allAnnoucementsDataWithSavedField.length > 0) {
      return allAnnoucementsDataWithSavedField.map((annoucementData) => (
        <AnnouncementItem
          key={annoucementData._id}
          annoucementData={annoucementData}
          disable={false}
        />
      ));
    } else {
      return (
        <div className="ml-4 text-[14px] text-[black] font-semibold">
          No announcement made yet.
        </div>
      );
    }
  };

  const isSaved = (idOfAnnouncement) => {
    let found = false;
    allSavedAnnoucementsData.forEach((element) => {
      if (element._id === idOfAnnouncement) {
        found = true;
      }
    });
    return found;
  };

  allAnnouncementsData.forEach((element) => {
    allAnnoucementsDataWithSavedField.push({
      ...element,
      saved: isSaved(element._id),
    });
  });

  return (
    <>
      <Helmet>
        <title>All Announcements| Placement Portal</title>
      </Helmet>
      <div className=" ">
        {isLoading ? <Spinner /> : checkAnnouncementExists()}
      </div>
    </>
  );
};
export default AllAnnouncements;
