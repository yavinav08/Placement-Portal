import React, { useEffect, useState } from "react";
import styles from "./JobsList.module.css";
import RouteNavbar from "../../../../components/global/TableNav/NavBar";
import { Routes, Route, Outlet } from "react-router-dom";
import JobsList from "./JobList";

const JobScreen = () => {
  return (
    <div className="p-6 py-8">
      <div className={`${styles.heading} py-2 px-4`}>Job Applications</div>
      <RouteNavbar
        text={["Unapproved", "Incomplete", "Approved"]}
        routes={["./", "./incomplete", "./approved"]}
      />
      <Routes>
        <Route path="/approved" exact element={<JobsList approved={true} />} />
        <Route
          path="/"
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

export default JobScreen;
