import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import ProfileScreen from "./Profile/ProfileScreen.js";
import CvUpload from "./CvUpload/CvUplod";
import FeePayment from "./FeePayment/FeePayment";
import PreferenceList from "./PreferenceList/PreferenceList.js";
import Announcements from "./Announcements/Announcements.js";
import AnnouncementDetails from "./Announcements/AnnouncementDetails.js";
import AllAnnouncements from "./Announcements/AllAnnouncements.js";
import SavedAnnouncements from "./Announcements/SavedAnnouncements.js";
import CompanyAnnouncements from "./an1/CompanyAnnouncements.js";
import Page404 from "../../Page404";
import SideNavBar from "../../../components/global/SideNavBar/SideNavBar.js";
import TopNavBar from "../../../components/global/TopNavBar/TopNavBar.js";
import { studentscreentopbar } from "../../../constant/topnavbarcontent";
import { studentscreen } from "../../../constant/sidenavbarcontent.js";
import StudentHome from "./Home/StudentHome.jsx";
import JobApplication from "./JobApplication/JobApplication.js";
import CurrSlotJobs from "./JobApplication/CurrSlotJobs.js";
import AppliedJobs from "./JobApplication/AppliedJobs.js";
import PrevJobs from "./JobApplication/PrevJobs.js";
import JobDetailRoute from "../../../components/JobApplicationDetails/JobDetailRoute";
import JobDetail from "./JobApplication/JobDetail.js";
import { useDispatch } from "react-redux";
import { getProfile } from "../../../redux/slices/authSlice.js";
import Help from "./Help/Help.js";
import { useMediaQuery } from "react-responsive";
import { Helmet } from "react-helmet";
import * as Sentry from "@sentry/react";
import Footer from "../../../components/global/Footer.jsx";
import ErrorPage from "../../ErrorPage.js";
import StudentCalendar from "./Calendar/StudentCalendar.js";
const StudentScreen = () => {
  let sidenavbararr = studentscreen;
  let topnavbararr = studentscreentopbar;
  const isTabletOrMobile = useMediaQuery({ query: "(max-width: 1224px)" });
  // console.log("Student screen");
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getProfile());
  }, []);

  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <div
      className="min-h-screen min-w-full"
      style={{
        paddingLeft: isTabletOrMobile ? "1rem" : "270px",
        backgroundColor: "#EEF1F4",
        transition: "all ease-in 350ms",
      }}
      id="content-wrapper"
    >
      <Helmet>
        <title>Student Home</title>
        {isPortrait && <meta name="viewport" content="width=viewport" />}
      </Helmet>
      <SideNavBar sidenavbararr={sidenavbararr} />
      <TopNavBar topnavbararr={topnavbararr} />
      <Sentry.ErrorBoundary
        fallback={
          <ErrorPage
            text="An error has occurred! Please refresh the page or contact
      placement@iitg.ac.in if the issue persits"
          />
        }
      >
        <div
          style={{
            paddingBottom: "3rem",
          }}
        >
          <Routes>
            <Route path="/profile/*" element={<ProfileScreen />} />
            <Route path="/cv-upload/*" element={<CvUpload />} />
            <Route path="/fee-payment/*" element={<FeePayment />} />
            <Route
              path="/job-application/view/:jafId/*"
              element={<JobDetailRoute />}
            />
            <Route path="/preferences/*" element={<PreferenceList />} />
            <Route path="/job-application/*" element={<JobApplication />} />
            <Route path="/curr-slot-jobs/*" element={<CurrSlotJobs />} />
            <Route path="/prev-slot-jobs/*" element={<PrevJobs />} />
            <Route path="/applied-jobs/*" element={<AppliedJobs />} />
            <Route path="/Announcements/*" element={<Announcements />} />
            <Route path="/calendar/*" element={<StudentCalendar />} />
            <Route
              path="/Announcements/:id/*"
              element={<AnnouncementDetails />}
            />
            {/* <Route path="/help/*" element={<Help />} /> */}
            <Route
              path="/Announcements/AllAnnouncements/*"
              element={<AllAnnouncements />}
            />
            <Route
              path="/Announcements/SavedAnnouncements/*"
              element={<SavedAnnouncements />}
            />
            <Route path="/" element={<StudentHome />} />
            <Route path="*" element={<Page404 />} />
          </Routes>
          {/* <Footer /> */}
        </div>
      </Sentry.ErrorBoundary>
    </div>
  );
};

export default StudentScreen;
