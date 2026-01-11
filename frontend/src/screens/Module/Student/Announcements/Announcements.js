import React, { useRef } from "react";
import AllAnnouncements from "./AllAnnouncements";
import SavedAnnouncements from "./SavedAnnouncements";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchAnnouncements,
  fetchSavedAnnouncements,
} from "../../../../redux/slices/announcement/announcementActions";
import { Helmet } from "react-helmet";

const Announcements = () => {
  const [activeTab, setActiveTab] = useState("All Announcements");

  const dispatch = useDispatch();
  const allAnnouncementsData = useSelector(
    (state) => state.announcement.announcements
  );
  const allSavedAnnoucementsData = useSelector(
    (state) => state.announcement.savedAnnouncements
  );
  const isAnnouncementLoading = useSelector(
    (state) => state.announcement.isAnnouncementLoading
  );
  const isSavedAnnouncementLoading = useSelector(
    (state) => state.announcement.isSavedAnnouncementLoading
  );

  const [allann, setAllAnn] = React.useState([]);
  const [allsavedann, setAllSavedAnn] = React.useState([]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };
  React.useEffect(() => {
    dispatch(fetchAnnouncements());
    dispatch(fetchSavedAnnouncements());
  }, []);

  React.useEffect(() => {
    setAllAnn(allAnnouncementsData);
  }, [allAnnouncementsData]);

  React.useEffect(() => {
    setAllSavedAnn(allSavedAnnoucementsData);
  }, [allSavedAnnoucementsData]);

  const searchtext = useRef("");
  const searchResults = (e) => {
    e.preventDefault();
  };

  const givesearchresults = () => {
    let searcharray = [];
    if (activeTab == "All Announcements") {
      if (searchtext != "") {
        searcharray = allAnnouncementsData.filter((announcement) => {
          return (
            announcement.description.includes(searchtext.current.value) ||
            announcement.subject.includes(searchtext.current.value)
          );
        });
        setAllAnn(searcharray);
      } else {
        setAllAnn(allAnnouncementsData);
      }
    } else if (activeTab == "Saved Announcements") {
      if (searchtext != "") {
        searcharray = allSavedAnnoucementsData.filter((announcement) => {
          let newdesc = announcement.description.toLocaleLowerCase();
          let newsub = announcement.subject.toLocaleLowerCase();
          return (
            newdesc.includes(searchtext.current.value.toLocaleLowerCase()) ||
            newsub.includes(searchtext.current.value.toLocaleLowerCase())
          );
        });
        setAllSavedAnn(searcharray);
      } else {
        setAllSavedAnn(allSavedAnnoucementsData);
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Announcements | Placement Portal</title>
      </Helmet>
      <div className="flex flex-col  h-screen p-6">
        <div className="py-2 mb-4  bg-white">
          <div className="mb-4 bg-white flex flex-row items-stretch ">
            <div className="self-center font-semibold text-[1.8rem] sm:text-3xl px-4">
              Announcements
            </div>
          </div>
          <div className=" bg-white pb-3  w-full border-b-2  border-[#E9E9EB]">
            <div className="flex flex-col justify-between md:pd-6 md:flex-row w-full ">
              <div className="flex flex-col  sm:flex-row">
                <div className="flex flex-col mb-4 sm:mb-0">
                  <div
                    className="place-self-center flex justify-center font-semibold text-normal px-5 w-full sm:w-48 cursor-pointer pb-2"
                    style={{
                      borderBottom:
                        activeTab == "All Announcements"
                          ? "  2px solid #2164E8"
                          : "",
                    }}
                    onClick={() => handleTabChange("All Announcements")}
                  >
                    All Announcements
                  </div>
                </div>
                <div className="flex flex-col mx-2">
                  <div
                    className="place-self-center flex justify-center  font-semibold text-normal px-5 w-full sm:w-52 cursor-pointer pb-2 "
                    onClick={() => handleTabChange("Saved Announcements")}
                    style={{
                      borderBottom:
                        activeTab == "Saved Announcements"
                          ? "  2px solid #2164E8"
                          : "",
                    }}
                  >
                    Saved Announcements
                  </div>
                </div>
              </div>
              <div className="flex flex-row pt-4 px-4  md:pb-0 md:justify-end md:pr-6 md:pt-0 md:pl-0">
                <form
                  className="w-full  md:w-[16.3rem]"
                  onSubmit={(e) => searchResults(e)}
                >
                  <label
                    htmlFor="default-search"
                    className="mb-2 text-sm font-medium  sr-only "
                  >
                    Search Title
                  </label>
                  <div className="relative ">
                    <div className="flex absolute inset-y-0 left-2 items-center pointer-events-none">
                      <svg
                        className="w-5 h-5 text-gray-500 dark:text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        ></path>
                      </svg>
                    </div>
                    <input
                      onChange={givesearchresults}
                      ref={searchtext}
                      type="search"
                      id="default-search"
                      className="h-8 block p-4 pl-10 w-full text-sm text-gray-900 bg-gray-50  border border-gray-300 focus:ring-gray-300 focus:border-gray-300   dark:placeholder-gray-400 dark:text-black  "
                      placeholder="Search Title"
                      required
                    />
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="px-4  items-center py-2 w-full break-words">
            Click on the
            <svg
              width="12"
              height="16"
              viewBox="0 0 12 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ display: "inline-block", margin: "0 0.5rem" }}
            >
              <path
                d="M0 2.5C0 1.11929 1.11929 0 2.5 0H9.5C10.8807 0 12 1.11929 12 2.5V15.5C12 15.6881 11.8945 15.8602 11.7269 15.9456C11.5593 16.0309 11.358 16.015 11.2059 15.9044L6 12.1182L0.794086 15.9044C0.641993 16.015 0.440696 16.0309 0.273111 15.9456C0.105526 15.8602 0 15.6881 0 15.5V2.5ZM2.5 1C1.67157 1 1 1.67157 1 2.5V14.5181L5.70592 11.0956C5.88124 10.9681 6.11876 10.9681 6.29409 11.0956L11 14.5181V2.5C11 1.67157 10.3284 1 9.5 1H2.5Z"
                fill="#494D57"
              />
            </svg>
            icon to save or unsave any announcement.
          </div>
        </div>
        <div className="h-[70%] overflow-y-auto">
          {activeTab === "All Announcements" ? (
            <AllAnnouncements
              allAnnouncementsData={allann}
              isLoading={isAnnouncementLoading && isSavedAnnouncementLoading}
              allSavedAnnoucementsData={allsavedann}
            />
          ) : (
            <SavedAnnouncements
              allSavedAnnoucementsData={allsavedann}
              isLoading={isSavedAnnouncementLoading}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default Announcements;
