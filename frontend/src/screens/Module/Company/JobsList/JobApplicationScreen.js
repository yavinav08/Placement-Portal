import React, { useEffect, useState } from "react";
import styles from "../../Coordinator/JobsList/JobsList.module.css";
import RouteNavbar from "../../../../components/global/TableNav/NavBar";
import { Routes, Route, Outlet } from "react-router-dom";
import JobsList from "./JobsList";
import { Helmet } from "react-helmet";
import { useMediaQuery } from "react-responsive";

const JobApplicationScreen = () => {
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <div className="mt-9 ml-6 mr-6">
      <Helmet>
        <title>Job Applications | Placement Portal</title>
        {isPortrait && <meta name="viewport" content="width=900" />}
      </Helmet>
      <div className={`${styles.heading} py-2 px-4`}>Job Applications</div>
      <RouteNavbar
        text={["All Jobs", "Unapproved Jobs", "Incomplete JAFs"]}
        routes={["./", "./unapproved", "./incomplete"]}
      />
      <Routes>
        <Route
          path="/"
          exact
          element={<JobsList approved={true} complete={true} />}
        />
        <Route
          path="/unapproved"
          exact
          element={<JobsList approved={false} complete={true} />}
        />
        <Route
          path="/incomplete"
          exact
          element={<JobsList approved={false} complete={false} />}
        />
      </Routes>
    </div>
  );
};

export default JobApplicationScreen;
