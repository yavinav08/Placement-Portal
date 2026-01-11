import React, { useState, useEffect } from "react";
import styles from "./Home.module.css";
import { useNavigate } from "react-router-dom";
import JobsList from "./JobList";
import Button from "../JobsList/Button";
import { useDispatch } from "react-redux";
import { setJAF } from "../../../../redux/slices/jafData/jafSlice";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <>
      <div className={styles.home_page}>
        <div className={styles.formstable}>
          <div className={styles.formstable_heading}>
            Job Application Forms
            <Button
              text="New JAF"
              svg="plus"
              btn="blue"
              onClick={() => {
                dispatch(setJAF(null));
                navigate("/company/jobform/details");
              }}
            />
          </div>
          <div className={styles.formstable_body}>
            <div className="px-2 pb-6">
              <JobsList />
            </div>
          </div>
          <div className={styles.view_all_jobs}>
            <div
              className={styles.view_all_jobs_link}
              onClick={() => navigate("./job_list/")}
            >
              View All Job Applications
            </div>
          </div>
        </div>
        <div
          className={styles.usermanual}
          onClick={() => window.open("https://youtu.be/I3NDLygvRfQ")}
        >
          <div className={styles.usermanual_header}>
            <svg
              width="15"
              height="14"
              viewBox="0 0 15 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.5 0C13.0977 0 14.4037 1.24892 14.4949 2.82373L14.5 3V7H10.5L10.3237 7.00509C8.80725 7.09296 7.59296 8.30725 7.50509 9.82373L7.5 10V14H3.5C1.90232 14 0.596339 12.7511 0.505093 11.1763L0.5 11V3C0.5 1.40232 1.74892 0.0963391 3.32373 0.00509262L3.5 0H11.5ZM14.4007 8.00099C14.3232 8.23761 14.2018 8.45897 14.0416 8.65284L13.9142 8.79289L9.29289 13.4142C9.0687 13.6384 8.79677 13.8039 8.50099 13.9007L8.5 10L8.50549 9.85074C8.57802 8.86762 9.36123 8.08214 10.3433 8.00604L10.5 8L14.4007 8.00099Z"
                fill="#353B47"
              />
            </svg>

            <div className={styles.usermanual_heading}>User Manual</div>
          </div>
          <div className={styles.greendiv}>
            <div className={styles.greencircle}>
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 0.625C24.4914 0.625 31.375 7.50862 31.375 16C31.375 24.4914 24.4914 31.375 16 31.375C7.50862 31.375 0.625 24.4914 0.625 16C0.625 7.50862 7.50862 0.625 16 0.625ZM16 22.4062C14.9386 22.4062 14.0781 23.2667 14.0781 24.3281C14.0781 25.3895 14.9386 26.25 16 26.25C17.0614 26.25 17.9219 25.3895 17.9219 24.3281C17.9219 23.2667 17.0614 22.4062 16 22.4062ZM16 7.03125C13.1695 7.03125 10.875 9.32579 10.875 12.1562C10.875 12.8639 11.4486 13.4375 12.1562 13.4375C12.8639 13.4375 13.4375 12.8639 13.4375 12.1562C13.4375 10.741 14.5848 9.59375 16 9.59375C17.4152 9.59375 18.5625 10.741 18.5625 12.1562C18.5625 13.1059 18.3509 13.6408 17.6246 14.4562L17.3275 14.7765L16.6507 15.4672C15.2614 16.9233 14.7188 17.9718 14.7188 19.8438C14.7188 20.5514 15.2924 21.125 16 21.125C16.7076 21.125 17.2812 20.5514 17.2812 19.8438C17.2812 18.8941 17.4928 18.3592 18.2192 17.5438L18.5163 17.2235L19.193 16.5328C20.5823 15.0767 21.125 14.0282 21.125 12.1562C21.125 9.32579 18.8305 7.03125 16 7.03125Z"
                  fill="#212121"
                />
              </svg>
            </div>
          </div>
          <div className={styles.guidetext}>
            <div className={styles.guidetext1}>A guide to navigate</div>
            <div className={styles.guidetext2}>the interface</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
