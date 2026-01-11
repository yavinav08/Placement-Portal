import React, { useState, useEffect } from "react";
import styles from "./CoordinatorHome.module.css";
import { ReactComponent as Folder } from "../../../../assets/Folder.svg";
import { ReactComponent as Download } from "../../../../assets/Download.svg";
import { ReactComponent as ArrowCross } from "../../../../assets/ArrowCross.svg";
// import {ReactComponent as Profile} from '../../../../assets/Profile.svg'
// import {ReactComponent as ArrowDown} from '../../../../assets/ArrowDown.svg'
import { ReactComponent as Bookmark } from "../../../../assets/Bookmark.svg";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { Link, useNavigate } from "react-router-dom";
import InnerHtml from "../../../../components/global/InnerHtml";
import axios from "axios";
import moment from "moment";
import { BACKEND_API } from "../../../../api";

const CoordinatorHome = () => {
  const navigate = useNavigate();
  // const [announcement, setAnnouncement] = useState([]);
  const [navlinks, setNavlinks] = useState("Latest Announcements");
  const [page_details, setPage_details] = useState({
    jobs_approved: 0,
    companies: 0,
    students: 0,
    announcements: [],
    savedAnnouncements: [],
    totaljobs: 0,
  });

  useEffect(() => {
    const getPageDetails = async () => {
      const { data } = await axios.get(`${BACKEND_API}/coordinator/home`, {
        withCredentials: true,
      });
      setPage_details(data.data);
    };

    getPageDetails();
  }, []);

  const giveAnnouncement = (announcement) => {
    if (announcement == "Latest Announcements") {
      return page_details.announcements.length > 0 ? (
        <div className="w-full flex flex-col gap-2">
          <div className="w-full flex flex-col gap-1">
            {page_details?.announcements?.map((el, idx) => {
              if (idx < 2) {
                return (
                  <div
                    className="px-4 py-2 w-full border-[1px] border-[#D1D3D5] cursor-pointer"
                    onClick={() => navigate("Announcements/" + el._id)}
                    key={idx}
                  >
                    <div className="flex justify-between items-center">
                      <p className="text-[18px] font-semibold text-[#353B47]">
                        {el.subject}
                      </p>
                      {/* <Bookmark /> */}
                    </div>
                    <div className="text-[#494D57] text-sm flex items-end justify-between">
                      <InnerHtml html={el.description} />
                      <p>{moment.utc(el.createdAt).format("DD/MM/YYYY")}</p>
                    </div>
                  </div>
                );
              }

              return null;
            })}

            <div className={styles.all_announcements}>
              <Link
                to="announcements"
                className={styles.all_announcements_link}
              >
                All Announcements
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-grow justify-start text-[#494D57] text-base mb-8">
          <p>There is no announcement available.</p>
        </div>
      );
    }
    if (announcement == "Saved Announcements") {
      return page_details.savedAnnouncements.length > 0 ? (
        <div className="w-full flex flex-col gap-2">
          <div className="w-full flex flex-col gap-1">
            {page_details.savedAnnouncements.map((el, idx) => {
              if (idx >= 2) return null;
              return (
                <div
                  key={idx}
                  className="cursor-pointer px-4 py-2 w-full border-[1px] border-[#D1D3D5]"
                  onClick={() => navigate("Announcements/" + el._id)}
                >
                  <div className="flex justify-between items-center">
                    <p className="text-[18px] font-semibold text-[#353B47]">
                      {el.subject}
                    </p>
                  </div>
                  <div className="text-[#494D57] text-sm flex items-end justify-between">
                    <InnerHtml html={el.description} />
                    <p>{moment.utc(el.createdAt).format("DD/MM/YYYY")}</p>
                  </div>
                </div>
              );
            })}

            <div className={styles.all_announcements}>
              <Link
                to="announcements"
                className={styles.all_announcements_link}
              >
                All Announcements
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-grow justify-start text-[#494D57] text-base mb-8">
          <p>There is no saved announcement available.</p>
        </div>
      );
    }
  };

  return (
    <div className="w-full py-2 px-6 flex flex-col">
      {/* <div className=' w-full h-[11%] flex justify-end items-center'>
            <Profile/>
            <span className='px-2 text-sm text-[#2164E8] font-normal'>Mona Kane</span>
            <ArrowDown/>
        </div> */}
      <div className=" w-full h-[60%] mb-[3%]  flex flex-col">
        <div className={styles.home_navtop}>
          <p className="text-[32px] font-semibold  text-[#1E2532] px-4 py-1 border-b-2">
            Announcements
          </p>
          <div className={styles.home_navtop_links}>
            <div className={styles.home_nav}>
              <div
                className={styles.home_nav_head}
                onClick={() => setNavlinks("Latest Announcements")}
                style={{
                  fontSize:
                    navlinks === "Latest Announcements" ? "16px" : "14px",
                  color:
                    navlinks === "Latest Announcements" ? "#1E2532" : "#494D57",
                  borderBottom:
                    navlinks === "Latest Announcements"
                      ? "2px solid #2164E8"
                      : "none",
                  // padding: "0.75rem 1rem",
                }}
              >
                Latest Announcements
              </div>
              <div
                className={styles.home_nav_head}
                onClick={() => setNavlinks("Saved Announcements")}
                style={{
                  fontSize:
                    navlinks === "Saved Announcements" ? "16px" : "14px",
                  color:
                    navlinks === "Saved Announcements" ? "#1E2532" : "#494D57",
                  borderBottom:
                    navlinks === "Saved Announcements"
                      ? "2px solid #2164E8"
                      : "none",
                  // padding: "0.75rem 1rem",
                }}
              >
                Saved Announcements
              </div>
            </div>
            <div
              // className="flex justify-start  items-center px-8 cursor-pointer border-2 "
              onClick={() => navigate("/coordinator/announcements")}
              className={styles.home_nav_newannouncement}
            >
              <div className="w-[11rem] flex justify-between items-center text-white bg-[#2164E8] px-3 py-[6px] text-sm font-semibold cursor-pointer">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 13 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ marginRight: "0.7rem" }}
                >
                  <path
                    d="M0 3.75C0 2.23122 1.23122 1 2.75 1H7.24075C7.65497 1 7.99075 1.33579 7.99075 1.75C7.99075 2.16421 7.65497 2.5 7.24075 2.5H2.75C2.05964 2.5 1.5 3.05964 1.5 3.75V10.25C1.5 10.9404 2.05964 11.5 2.75 11.5H9.25C9.94036 11.5 10.5 10.9404 10.5 10.25V5.74755C10.5 5.33333 10.8358 4.99755 11.25 4.99755C11.6642 4.99755 12 5.33333 12 5.74755V10.25C12 11.7688 10.7688 13 9.25 13H2.75C1.23122 13 0 11.7688 0 10.25V3.75ZM12.7802 0.219502C13.0731 0.512302 13.0733 0.987176 12.7805 1.28016L5.2805 8.78491L4 9L4.2195 7.72459L11.7195 0.219838C12.0123 -0.073148 12.4872 -0.0732985 12.7802 0.219502Z"
                    fill="white"
                  />
                </svg>
                New announcement
              </div>
            </div>
          </div>
        </div>
        <div className={styles.home_navbelow}>{giveAnnouncement(navlinks)}</div>
      </div>

      <div className={styles.home_announcements}>
        <div className={styles.home_announcement}>
          <div className={styles.jobs_approved}>
            <div className={styles.home_announcement_head}>
              <svg
                width="14"
                height="13"
                viewBox="0 0 14 13"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 0.5C4 0.223858 4.22386 0 4.5 0H9.5C9.77614 0 10 0.223858 10 0.5V3H11.5C12.8807 3 14 4.11929 14 5.5V10.5C14 11.8807 12.8807 13 11.5 13H2.5C1.11929 13 0 11.8807 0 10.5V5.5C0 4.11929 1.11929 3 2.5 3H4V0.5ZM9 3V1H5V3H9Z"
                  fill="#353B47"
                />
              </svg>
              <div className={styles.home_announcement_heading}>
                Jobs Approved
              </div>
            </div>
            <div className={styles.jobs_approved_circle}>
              <CircularProgressbar
                strokeWidth="5"
                value={`${
                  (page_details.jobs_approved / page_details.totaljobs) * 100
                }`}
                text={`${page_details.jobs_approved}/${page_details.totaljobs}`}
                styles={{
                  path: {
                    stroke: `#107C10`,
                  },
                  text: {
                    fill: `black`,
                  },
                }}
              />
            </div>
            <Link to="jobs/" className={styles.jobs_approved_view}>
              View Status
            </Link>
          </div>
        </div>
        <div className={styles.home_announcement}>
          <div className={styles.download}>
            <div className={styles.home_announcement_head}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 2C0 0.895432 0.89543 0 2 0H3L3 3.5C3 4.32843 3.67157 5 4.5 5L8.5 5C9.32843 5 10 4.32843 10 3.5V0H10.3787C10.9091 0 11.4178 0.210714 11.7929 0.585787L13.4142 2.20711C13.7893 2.58218 14 3.09089 14 3.62132V12C14 13.1046 13.1046 14 12 14V8.5C12 7.67157 11.3284 7 10.5 7H3.5C2.67157 7 2 7.67157 2 8.5L2 14C0.895431 14 0 13.1046 0 12V2ZM9 0H4L4 3.5C4 3.77614 4.22386 4 4.5 4L8.5 4C8.77614 4 9 3.77614 9 3.5V0ZM11 8.5V14H3V8.5C3 8.22386 3.22386 8 3.5 8H10.5C10.7761 8 11 8.22386 11 8.5Z"
                  fill="#353B47"
                />
              </svg>

              <div className={styles.home_announcement_heading}>Download</div>
            </div>
            <div className={styles.download_links}>
              <div
                className={styles.download_link}
                onClick={() => navigate("/coordinator/students")}
              >
                All Students’ Data
                <svg
                  width="12"
                  height="10"
                  viewBox="0 0 12 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ marginLeft: "1rem" }}
                >
                  <path
                    d="M8.24586 0.684025L11.7814 4.21956C12.0743 4.51245 12.0743 4.98733 11.7814 5.28022L8.24586 8.81575C7.95297 9.10865 7.4781 9.10865 7.1852 8.81575C6.89231 8.52286 6.89231 8.04799 7.1852 7.75509L9.44 5.49936L0.75 5.49989C0.370304 5.49989 0.0565091 5.21774 0.00684667 4.85166L0 4.74989C0 4.33568 0.335786 3.99989 0.75 3.99989L9.44 3.99936L7.1852 1.74469C6.89231 1.45179 6.89231 0.976919 7.1852 0.684025C7.4781 0.391132 7.95297 0.391132 8.24586 0.684025Z"
                    fill="#212121"
                  />
                </svg>
              </div>
              <div
                className={styles.download_link}
                onClick={() =>
                  navigate("/coordinator/registered_companies/details")
                }
              >
                All Companies’ Data
                <svg
                  width="12"
                  height="10"
                  viewBox="0 0 12 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ marginLeft: "1rem" }}
                >
                  <path
                    d="M8.24586 0.684025L11.7814 4.21956C12.0743 4.51245 12.0743 4.98733 11.7814 5.28022L8.24586 8.81575C7.95297 9.10865 7.4781 9.10865 7.1852 8.81575C6.89231 8.52286 6.89231 8.04799 7.1852 7.75509L9.44 5.49936L0.75 5.49989C0.370304 5.49989 0.0565091 5.21774 0.00684667 4.85166L0 4.74989C0 4.33568 0.335786 3.99989 0.75 3.99989L9.44 3.99936L7.1852 1.74469C6.89231 1.45179 6.89231 0.976919 7.1852 0.684025C7.4781 0.391132 7.95297 0.391132 8.24586 0.684025Z"
                    fill="#212121"
                  />
                </svg>
              </div>
              <div
                className={styles.download_link}
                onClick={() => navigate("/coordinator/jobs")}
              >
                All Jobs Data
                <svg
                  width="12"
                  height="14"
                  viewBox="0 0 12 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ marginLeft: "1rem" }}
                >
                  <path
                    d="M1.5 12H10.5C10.9142 12 11.25 12.3358 11.25 12.75C11.25 13.1297 10.9678 13.4435 10.6018 13.4932L10.5 13.5H1.5C1.08579 13.5 0.75 13.1642 0.75 12.75C0.75 12.3703 1.03215 12.0565 1.39823 12.0068L1.5 12H10.5H1.5ZM5.89823 0.00684667L6 0C6.3797 0 6.69349 0.282154 6.74315 0.648229L6.75 0.75L6.75 8.438L9.0052 6.18414C9.27147 5.91787 9.68813 5.89366 9.98175 6.11152L10.0659 6.18414C10.3321 6.4504 10.3563 6.86707 10.1385 7.16068L10.0659 7.2448L6.53033 10.7803C6.26406 11.0466 5.8474 11.0708 5.55379 10.8529L5.46967 10.7803L1.93414 7.2448C1.64124 6.9519 1.64124 6.47703 1.93414 6.18414C2.2004 5.91787 2.61707 5.89366 2.91068 6.11152L2.9948 6.18414L5.25 8.44L5.25 0.75C5.25 0.370304 5.53215 0.0565091 5.89823 0.00684667L6 0L5.89823 0.00684667Z"
                    fill="#212121"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.home_announcement}>
          <div className={styles.registered_students}>
            <div className={styles.home_announcement_head}>
              <svg
                width="19"
                height="19"
                viewBox="0 0 19 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8.16658 11.5004C8.16658 11.2081 8.21672 10.9276 8.30886 10.667H2.5435C1.50848 10.667 0.669434 11.506 0.669434 12.541V13.3077C0.669434 13.7844 0.818105 14.2493 1.09474 14.6375C2.37987 16.4411 4.48234 17.3346 7.33315 17.3346C7.66444 17.3346 7.98565 17.3225 8.29666 17.2984C8.21231 17.0478 8.16658 16.7794 8.16658 16.5004V11.5004Z"
                  fill="#353B47"
                />
                <path
                  d="M7.33315 0.670898C9.63433 0.670898 11.4998 2.53638 11.4998 4.83756C11.4998 7.13875 9.63433 9.00423 7.33315 9.00423C5.03196 9.00423 3.16648 7.13875 3.16648 4.83756C3.16648 2.53638 5.03196 0.670898 7.33315 0.670898Z"
                  fill="#353B47"
                />
                <path
                  d="M8.99992 11.5004C8.99992 10.5799 9.74611 9.8337 10.6666 9.8337H16.4999C17.4204 9.8337 18.1666 10.5799 18.1666 11.5004V16.5004C18.1666 17.4208 17.4204 18.167 16.4999 18.167H10.6666C9.74611 18.167 8.99992 17.4208 8.99992 16.5004V11.5004ZM11.0833 12.3337C10.8531 12.3337 10.6666 12.5202 10.6666 12.7504C10.6666 12.9805 10.8531 13.167 11.0833 13.167H16.0833C16.3134 13.167 16.4999 12.9805 16.4999 12.7504C16.4999 12.5202 16.3134 12.3337 16.0833 12.3337H11.0833ZM11.0833 14.8337C10.8531 14.8337 10.6666 15.0202 10.6666 15.2504C10.6666 15.4805 10.8531 15.667 11.0833 15.667H16.0833C16.3134 15.667 16.4999 15.4805 16.4999 15.2504C16.4999 15.0202 16.3134 14.8337 16.0833 14.8337H11.0833Z"
                  fill="#353B47"
                />
              </svg>

              <div className={styles.home_announcement_heading}>
                Registered Students
              </div>
            </div>
            <div className={styles.registered_students_count}>
              <div className={styles.registered_students_totalhead}>
                <div className={styles.registered_students_total}>Total</div>
                <span
                  style={{
                    fontSize: "32px",
                    fontWeight: "600",
                    color: "#107c10",
                  }}
                >
                  :
                </span>
                <div className={styles.registered_students_totalcount}>
                  {page_details.students}
                </div>
              </div>
            </div>
            <Link to="students" className={styles.registered_students_verify}>
              Verify Students' CV
            </Link>
          </div>
        </div>
        <div className={styles.home_announcement}>
          <div className={styles.registered_companies}>
            <div className={styles.home_announcement_head}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.54057 10.6626L7.43758 10.6624C7.1466 11.0146 6.95887 11.4553 6.92075 11.9381L6.91355 12.121V15.871C6.91355 16.4251 7.11023 16.9333 7.43758 17.3296L7.33022 17.3302C4.47941 17.3302 2.37694 16.4367 1.09181 14.6331C0.815175 14.2449 0.666504 13.78 0.666504 13.3033V12.5366C0.666504 11.5016 1.50555 10.6626 2.54057 10.6626ZM11.2886 8.57932H13.7886C14.3279 8.57932 14.7715 8.98921 14.8248 9.51448L14.8302 9.62098L14.8298 10.6623L15.8719 10.6627C16.6773 10.6627 17.3302 11.3156 17.3302 12.121V15.871C17.3302 16.6764 16.6773 17.3293 15.8719 17.3293H9.20522C8.3998 17.3293 7.74689 16.6764 7.74689 15.871V12.121C7.74689 11.3156 8.3998 10.6627 9.20522 10.6627L10.2465 10.6623L10.2469 9.62098C10.2469 9.08164 10.6568 8.63804 11.182 8.5847L11.2886 8.57932H13.7886H11.2886ZM13.5802 9.82932H11.4969L11.4965 10.6623H13.5798L13.5802 9.82932ZM7.33022 0.666504C9.63141 0.666504 11.4969 2.53198 11.4969 4.83317C11.4969 7.13436 9.63141 8.99984 7.33022 8.99984C5.02903 8.99984 3.16355 7.13436 3.16355 4.83317C3.16355 2.53198 5.02903 0.666504 7.33022 0.666504Z"
                  fill="#353B47"
                />
              </svg>

              <div className={styles.home_announcement_heading}>
                Registered Companies
              </div>
            </div>
            <div className={styles.registered_companies_count}>
              <div className={styles.registered_companies_totalhead}>
                <div className={styles.registered_companies_total}>Total</div>
                <span
                  style={{
                    fontSize: "32px",
                    fontWeight: "600",
                    color: "#107c10",
                  }}
                >
                  :
                </span>
                <div className={styles.registered_companies_totalcount}>
                  {page_details.companies}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoordinatorHome;
