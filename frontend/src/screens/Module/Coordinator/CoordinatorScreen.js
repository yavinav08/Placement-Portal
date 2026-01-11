import React, { useEffect, useRef } from "react";
import { Routes, Route } from "react-router-dom";
import { coordinatorscreen } from "../../../constant/sidenavbarcontent";
import SideNavBar from "../../../components/global/SideNavBar/SideNavBar.js";
import Page404 from "../../Page404";
import CoordinatorHome from "./Home/CoordinatorHome";
import RecruitersDetailsDownload from "./RegisteredCompanies/RecruitersDetailsDownload.js";
import RecruitersDetails from "./RegisteredCompanies/RecruitersDetails.js";
import StudentDetails from "./Students/StudentDetails.js";
import StudentDetailsDownload from "./Students/StudentDetailsDownload.js";
import PlacedInternData from "./PlacedInternData/PlacedInternData.js";
import ProgrammesList from "./ProgrammesList/ProgrammesList";
import JobScreen from "./JobsList/JobsScreen";
import {
  companyscreentopbar,
  coordinatorcreentopbar,
  studentscreentopbar,
} from "../../../constant/topnavbarcontent";
import TopNavBar from "../../../components/global/TopNavBar/TopNavBar";
import { getProfile } from "../../../redux/slices/authSlice";
import JobDetailRoute from "../../../components/JobApplicationDetails/JobDetailRoute";
import { useDispatch } from "react-redux";
import CompanyDetailsHome from "../../../components/JobApplicationDetails/CompanyDetailsHome";
import { useMediaQuery } from "react-responsive";
import CompanyAnnouncements from "../Student/an1/CompanyAnnouncements";
import StudentDetailRoute from "../../../components/StudentDetails/StudentDetailsRoute";
import { Helmet } from "react-helmet";
import Footer from "../../../components/global/Footer";
import AnnouncementDetails from "../Student/Announcements/AnnouncementDetails";
import JobFrom from "../Company/JobForm/JobForm";
import * as Sentry from "@sentry/react";
import ErrorPage from "../../ErrorPage";
import RegisteredStudents from "../Company/RegisteredStudents/RegisteredStudents";
import CoordinatorCalendar from "./Calendar/CoordinatorCalendar";
import SlotSpot from "./Slot-List/SlotSpot";

const CoordinatorScreen = () => {
  let sidenavbararr = coordinatorscreen;
  let topnavbararr = coordinatorcreentopbar;
  const isTabletOrMobile = useMediaQuery({ query: "(max-width: 1224px)" });
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getProfile());
  }, []);

  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <div
      className="relative min-h-screen min-w-full"
      style={{
        paddingLeft: isTabletOrMobile ? "1rem" : "270px",
        backgroundColor: "#EEF1F4",
        transition: "all ease-in 350ms",
      }}
      id="content-wrapper"
    >
      <Helmet>
        <title>Coordinator Home | Placement Portal</title>
        {isPortrait && <meta name="viewport" content="width=900" />}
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
          id="wrapper"
        >
          <Routes>
            <Route path="/" element={<CoordinatorHome />} />
            <Route
              exact
              path="/registered_companies/details"
              element={<RecruitersDetails />}
            />

            <Route
              exact
              path="/registered_companies/details/:id"
              element={<CompanyDetailsHome />}
            />
            <Route path="/jobform/edit/:jafId/*" element={<JobFrom />} />

            <Route
              exact
              path="/registered_companies/download"
              element={<RecruitersDetailsDownload />}
            />
            <Route exact path="/students" element={<StudentDetails />} />
            <Route
              exact
              path="/placed_students"
              element={<PlacedInternData />}
            />
            <Route
              exact
              path="/students/:studId/*"
              element={<StudentDetailRoute />}
            />
            <Route
              path="/jobs/:id/registered_students"
              element={<RegisteredStudents />}
            />
            <Route
              exact
              path="/jobs/:jobId/registered_students/:cvId/*"
              element={<StudentDetailRoute />}
            />
            <Route
              exact
              path="/jobs/:id/registered_students/download"
              element={<StudentDetailsDownload />}
            />
            <Route
              exact
              path="/students/download"
              element={<StudentDetailsDownload />}
            />
            <Route
              path="/Announcements/:id/*"
              element={<AnnouncementDetails />}
            />
            <Route path="/Announcements/" element={<CompanyAnnouncements />} />
            {/* <Route path="/registered_companies/*" element={} /> */}
            <Route path="/calendar/*" element={<CoordinatorCalendar />} />
            <Route path="/programmes-list/*" element={<ProgrammesList />} />
            <Route path="/slot-list/*" element={<SlotSpot/>}/>
            <Route path="/jobs/view/:jafId/*" element={<JobDetailRoute />} />
            <Route path="/jobs/*" element={<JobScreen />} />

            <Route path="*" element={<Page404 />} />
          </Routes>
          {/* <Footer /> */}
        </div>
      </Sentry.ErrorBoundary>
    </div>
  );
};

export default CoordinatorScreen;
