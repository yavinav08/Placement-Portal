import React from 'react'
import AppliedJobsScreen from './AppliedJobsScreen'
import styles from "./JobsList.module.css";
import RouteNavbar from "../../../../components/global/TableNav/NavBar";
import { Routes, Route, Outlet } from "react-router-dom";
export default function AppliedJobs() {
  return (
      <div className="p-6 py-8">
      <div className={`${styles.heading} py-2 px-4`}>Applied Jobs</div>
      <RouteNavbar
        text={["All", "Shortlist", "Waitlist"]}
        routes={["./", "./shortlist", "./waitlist"]}
      />
      <Routes>
        <Route path="/shortlist" exact element={<AppliedJobsScreen status={2} />} />
        <Route
          path="/"
          exact
          element={<AppliedJobsScreen status={1} />}
        />
        <Route
          path="/waitlist"
          exact
          element={<AppliedJobsScreen status={3}/>}
        />
      </Routes>
    </div>
  )
}
