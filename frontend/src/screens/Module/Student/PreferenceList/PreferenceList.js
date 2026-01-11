import React, { useState, useEffect } from "react";
import styles from "./PreferenceList.module.css";
import JobList from "./JobList";
import { SaveModal } from "./Components/SaveModal";
import { getPreferenceList } from "../../../../api/studentApi";
import Modal from "../../../../components/global/Modal/Modal";
import moment from "moment";
import { useSelector } from "react-redux";
import Screen from "../../../../components/global/Screen";
import { Helmet } from "react-helmet";

const PreferenceList = () => {
  const [openSaveModal, setOpenSaveModal] = useState(false);
  const authData = useSelector((state) => state.authData.authData);
  const [jobs, setJobs] = useState([]);
  useEffect(() => {
    getPreferenceList().then((res) => {
      setJobs(res.data.data);
    });
  }, []);

  const isLocked = !authData?.cv_verified || !authData?.fee_paid;
  const isDeadlinePassed =
    authData?.deadlines?.preference_list_deadline &&
    new Date() > new Date(authData?.deadlines?.preference_list_deadline);

  return isLocked ? (
    <Screen message="Not Open Yet !!Please try again later" />
  ) : (
    <>
      <Helmet>
        <title>Preference List | Placement Portal</title>
      </Helmet>
      <div className={styles.preference_list_page}>
        <Modal
          setOpenModal={setOpenSaveModal}
          openModal={openSaveModal}
          children={<SaveModal setOpenModal={setOpenSaveModal} jobs={jobs} />}
          title={"Save Changes"}
        />
        <div className={styles.preference_list}>
          <div className={styles.preference_list_heading}>
            <div className={styles.heading1}>Preference List</div>
            <div className={styles.heading2 + " text-sm"}>
              Last Updated on{" "}
              {moment.utc(authData?.updatedAt).format("DD/MM/YYYY")}
            </div>
          </div>
          <div className={styles.draginfo}>
            Click on the
            <span style={{ padding: "0 0.5rem", display: "inline-block" }}>
              <svg
                width="16"
                height="12"
                viewBox="0 0 16 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 1.25C0 0.835786 0.335786 0.5 0.75 0.5H15.25C15.6642 0.5 16 0.835786 16 1.25C16 1.66421 15.6642 2 15.25 2H0.75C0.335786 2 0 1.66421 0 1.25ZM0 6.25C0 5.83579 0.335786 5.5 0.75 5.5H15.25C15.6642 5.5 16 5.83579 16 6.25C16 6.66421 15.6642 7 15.25 7H0.75C0.335786 7 0 6.66421 0 6.25ZM0.75 10.5C0.335786 10.5 0 10.8358 0 11.25C0 11.6642 0.335786 12 0.75 12H15.25C15.6642 12 16 11.6642 16 11.25C16 10.8358 15.6642 10.5 15.25 10.5H0.75Z"
                  fill="#1E2532"
                />
              </svg>
            </span>
            icon and drag it up or down to re-order your Preference List of the
            companies/job profiles.
          </div>
          <JobList jobs={jobs} setJobs={setJobs} />
        </div>
        <div className={styles.extra_infos}>
          <div className={styles.deadline}>
            Deadline for filling Preference List :{" "}
            {moment
              .utc(authData?.deadlines?.preference_list_deadline)
              .format("DD/MM/YYYY")}
          </div>
          <div className={styles.extra_info}>
            <div className={styles.info1}>
              &#x2022; You can click on each job profile on the Preference List
              to see its details.
            </div>
            {/* <div className={styles.info2}>
              &#x2022; Your Preference List will be used to schedule your
              interviews accordingly.
            </div> */}
          </div>
          {!isDeadlinePassed && jobs.length > 0 && (
            <div className={styles.save}>
              <button
                className={styles.save_button}
                onClick={() => setOpenSaveModal(true)}
              >
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PreferenceList;
