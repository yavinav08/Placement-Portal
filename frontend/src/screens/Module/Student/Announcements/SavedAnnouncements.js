import React from "react";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";
import InnerHtml from "../../../../components/global/InnerHtml";
import Spinner from "../../../../components/global/Loading/Spinner";
import { extractDateAndTime } from "../../../../utils/dateAndTime";

const SavedAnnouncementItem = ({ subject, description, date, id }) => {
  const navigate = useNavigate();
  return (
    <div
      className="flex flex-row   border-4 shadow-md bg-white cursor-pointer"
      onClick={() => navigate("../Announcements/" + id)}
    >
      <div className="bg-blue-700">
        <div className="text-blue-700">f</div>
      </div>
      <div className="flex flex-col px-6 py-2 item-stretch w-full">
        <div className="flex flex-row justify-between ">
          <div className="w-11/12 self-center font-semibold text-lg text-[#353B47]">
            {subject}
          </div>
          <div className="ml-8 flex flex-row-reverse ">
            <div>
              <svg
                width="14"
                height="19"
                viewBox="0 0 14 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.19045 18.8547C0.694316 19.2117 0.00244141 18.8571 0.00244141 18.2459V3.25C0.00244141 1.45507 1.45752 0 3.25244 0H10.7508C12.5458 0 14.0008 1.45507 14.0008 3.25V18.2459C14.0008 18.8571 13.309 19.2117 12.8128 18.8547L7.00164 14.6738L1.19045 18.8547Z"
                  fill="#626670"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="md:mt-0 text-[#494D57] flex flex-row items-start gap-2 md:gap-6 justify-between">
          <div className="text-sm self-center font-normal">
            <InnerHtml html={description} ription />
          </div>
          <div className="hidden md:block text-xs">
            {extractDateAndTime(date)?.date}
            <p className="text-xs text-blue-700">Read</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const SavedAnnouncements = ({ allSavedAnnoucementsData, isLoading }) => {
  const checkAnnouncementExists = () => {
    if (allSavedAnnoucementsData.length > 0) {
      return allSavedAnnoucementsData.map((savedAnnoucementData) => (
        <SavedAnnouncementItem
          key={savedAnnoucementData._id}
          subject={savedAnnoucementData.subject}
          description={savedAnnoucementData.description}
          date={savedAnnoucementData.createdAt}
          id={savedAnnoucementData._id}
        />
      ));
    } else {
      return (
        <div className="ml-4 text-[14px] text-[black] font-semibold">
          No announcement saved yet.
        </div>
      );
    }
  };
  return (
    <>
      <Helmet>
        <title>Saved Announcements | Placement Portal</title>
      </Helmet>
      <div className="">
        {isLoading ? <Spinner /> : checkAnnouncementExists()}
      </div>
    </>
  );
};

export default SavedAnnouncements;
