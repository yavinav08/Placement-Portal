import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Routes, Route, Link } from "react-router-dom";
import SideNavBar from "../../../components/global/SideNavBar/SideNavBar.js";
import TopNavBar from "../../../components/global/TopNavBar/TopNavBar.js";
import { companyscreen } from "../../../constant/sidenavbarcontent.js";
import {
  companyscreentopbar,
  studentscreentopbar,
} from "../../../constant/topnavbarcontent";
import { getProfile } from "../../../redux/slices/authSlice.js";
import JobFrom from "./JobForm/JobForm.jsx";
import CourseStructure from "./CourseStructure/CourseStructure.js";
import Help from "./Help/Help.js";
import JobApplicationScreen from "./JobsList/JobApplicationScreen.js";
import RegisteredStudents from "./RegisteredStudents/RegisteredStudents.js";
import JobDetails from "./JobForm/JobDetails/JobDetails.jsx";
import CreateJAF from "./JobForm/CreateJAF.js";
import JobDetailRoute from "../../../components/JobApplicationDetails/JobDetailRoute.jsx";
import Home from "./Home/Home.js";
import { useMediaQuery } from "react-responsive";
import { setJAF } from "../../../redux/slices/jafData/jafSlice.js";
import StudentDetailsDownload from "../Coordinator/Students/StudentDetailsDownload.js";
import CompanyDetailsHome from "../../../components/JobApplicationDetails/CompanyDetailsHome.jsx";
import StudentDetailRoute from "../../../components/StudentDetails/StudentDetailsRoute";
import { Helmet } from "react-helmet";
import Footer from "../../../components/global/Footer.jsx";
import ErrorPage from "../../ErrorPage.js";
import * as Sentry from "@sentry/react";

const CompanyScreen = () => {
  let sidenavbararr = [
    {
      title: "Home",
      path: "/company",
      cName: "navtext",
      onClick: () => {
        dispatch(setJAF(null));
      },
    },
    {
      title: "Job Application Form",
      path: "/company/jobform/details",
      cName: "navtext",
      onClick: () => {
        dispatch(setJAF(null));
      },
    },

    {
      title: "Job Application List",
      path: "/company/job_list/",
      cName: "navtext",
      onClick: () => {
        dispatch(setJAF(null));
      },
    },
    {
      title: "Course Structure",
      path: "/company/course",
      cName: "navtext",
    },
    {
      title: "Help",
      path: "/company/help",
      cName: "navtext",
    },
  ];
  let topnavbararr = companyscreentopbar;

  const isTabletOrMobile = useMediaQuery({ query: "(max-width: 1224px)" });
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getProfile());
  }, []);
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
        <title>Company Home | Placement Portal</title>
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
        >
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route exact path="/profile" element={<CompanyDetailsHome />} />
            <Route path="/jobform/edit/:jafId/*" element={<JobFrom />} />
            <Route path="/jobform/view/:jafId/*" element={<JobDetailRoute />} />
            <Route path="/jobform/details" element={<CreateJAF />} />
            <Route path="/course/*" element={<CourseStructure />} />
            <Route path="/help/*" element={<Help />} />
            <Route path="/job_list/*" element={<JobApplicationScreen />} />
            <Route
              path="/job_list/:id/registered_students"
              element={<RegisteredStudents />}
            />
            <Route
              exact
              path="/job_list/:jobId/registered_students/:cvId/*"
              element={<StudentDetailRoute />}
            />
            <Route
              exact
              path="/job_list/:id/registered_students/download"
              element={<StudentDetailsDownload />}
            />
          </Routes>
        </div>
      </Sentry.ErrorBoundary>
      {/* <Footer /> */}
    </div>
  );
};

export default CompanyScreen;
