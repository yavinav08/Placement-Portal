import React, { useState, useEffect } from "react";
import styles from "./CourseStructure.module.css";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

const tableinfo = [
  {
    heading: "Under Graduate Programmes",
    info: [
      {
        programme: "B.Tech",
        description: "Bachelor of Technology",
        duration: "4 years",
      },
      {
        programme: "B.Des",
        description: "Bachelor of Design",
        duration: "4 years",
      },
    ],
  },
  {
    heading: "Post Graduate Programmes",
    info: [
      {
        programme: "M.Tech",
        description: "Master of Technology",
        duration: "2 years",
      },
      {
        programme: "MBA",
        description: "Master of Business Administration",
        duration: "2 years",
      },
      {
        programme: "M.Des",
        description: "Master of Design",
        duration: "2 years",
      },
      {
        programme: "M.S.(R)",
        description: "Master of Science by Research",
        duration: "2 years",
      },
      {
        programme: "M.Sc.",
        description: "Master of Science",
        duration: "2 years",
      },
      {
        programme: "M.A.",
        description: "Master of Arts",
        duration: "2 years",
      },
    ],
  },
  {
    heading: "Doctoral Programmes",
    info: [
      {
        programme: "Ph.D.",
        description: "Doctor of Philosophy",
        duration: "Min. 2 years",
      },
    ],
  },
];

const CourseStructure = () => {
  return (
    <>
      <Helmet>
        <title>Course Structure | Placement Portal</title>
      </Helmet>
      <div className={styles.course_page}>
        <div className={styles.course_heading}>
          <div className={styles.heading1}>Programme Abbreviations:</div>
        </div>
        <div className={styles.course_info}>
          <div className={styles.course}>
            {tableinfo.map((items, index) => (
              <div className={styles.course_table}>
                <div className={styles.course_table_heading}>
                  {items.heading}
                </div>
                <div>
                  <table className={styles.course_table_info}>
                    <tr>
                      <th className={styles.course_th}>Sr No.</th>
                      <th className={styles.course_th}>Programme</th>
                      <th className={styles.course_th}>Description</th>
                      <th className={styles.course_th}>Duration</th>
                    </tr>
                    {items.info.map((item, index) => (
                      <tr>
                        <td className={styles.course_td}>{index + 1}</td>
                        <td className={styles.course_td}>{item.programme}</td>
                        <td className={styles.course_td}>{item.description}</td>
                        <td className={styles.course_td}>{item.duration}</td>
                      </tr>
                    ))}
                  </table>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.extra_infos}>
            <div className={styles.extra_info}>
              <div className={styles.info1}>
                To view the complete course structure and
              </div>
              <div className={styles.info2}>
                curriculum click the below button.
              </div>
            </div>
            <div className={styles.viewcourse}>
              <button
                className={styles.viewcourse_button}
                onClick={() =>
                  window.open(
                    "https://www.iitg.ac.in/acad/courses_syllabee.php",
                    "_blank"
                  )
                }
              >
                View Course Structure
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CourseStructure;
