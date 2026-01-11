import React, { useEffect, useRef, useState } from "react";
import InputField from "../../../../../components/global/input/CustomInput";
import CustomSelect from "../../../../../components/global/CustomSelect/CustomSelectComponent";
import styles from "./AcademicsScreen.module.css";
import SaveChangesModal from "../../../../../components/Student/Profile/SaveChangesModal";
import { useDispatch, useSelector } from "react-redux";
import { setStudProfSaveOpen } from "../../../../../redux/slices/modalSlice";
import { API, getAllProgrammes } from "../../../../../api";
import Shape from "../../../../../assets/Shape.svg";

const AcademicsScreen = () => {
  const [saveModal, setSaveModal] = useState(false);
  const { authData } = useSelector((state) => state.authData);
  // console.log(authData);
  const handleClick = () => {};

  return (
    <>
      <div className={styles.academics_page}>
        {/* <div className={styles.academics_page_extradetails}> */}
        <div className={styles.academics_page_details}>
          <div className={styles.academics_page_details_input}>
            <label>Year of Admission</label>
            <div className={styles.undergraduate_cpi}>
              {authData.year_of_admission ? authData.year_of_admission : "-"}
            </div>
          </div>
          <div className={styles.academics_page_details_input}>
            <label>Active Backlogs</label>
            <div className={styles.undergraduate_cpi}>
              {authData.backlogs ? authData.backlogs : "-"}
            </div>
          </div>
        </div>
        {/* </div> */}

        <div className={styles.academics_page_details}>
          <div className={styles.academics_page_details_input}>
            <label>Major department</label>
            <div className={styles.undergraduate_cpi}>
              {authData.major?.department ? authData.major?.department : "-"}
            </div>
          </div>
          <div className={styles.academics_page_details_input}>
            <label>Major Cpi</label>
            <div className={styles.undergraduate_cpi}>
              {authData.major_cpi ? authData.major_cpi : "-"}
            </div>
          </div>
        </div>

        <div className={styles.academics_page_details_input}>
          <label>Major Programme</label>
          <div className={styles.undergraduate_cpi}>
            {authData.major?.programme ? authData.major?.programme : "-"}
          </div>
        </div>

        <div className={styles.academics_page_extradetails}>
          <div className={styles.academics_page_details_input}>
            <label>Major Discipline</label>
            <div className={styles.undergraduate_cpi}>
              {authData.major?.discipline ? authData.major?.discipline : "-"}
            </div>
          </div>
        </div>

        {/* <div className={styles.academics_page_extradetails}> */}
        <div className={styles.academics_page_details_input}>
          <label>Minor Admission Year</label>
          <div className={styles.undergraduate_cpi}>
            {authData.year_of_minor_admission
              ? authData.year_of_minor_admission
              : "-"}
          </div>
        </div>
        {/* </div> */}

        <div className={styles.academics_page_extradetails}>
          <div className={styles.academics_page_details_input}>
            <label>Minor Department</label>
            <div className={styles.undergraduate_cpi}>
              {authData.minor?.department ? authData.minor?.department : "-"}
            </div>
          </div>
        </div>

        {/* <div className={styles.academics_page_extradetails}> */}
        <div className={styles.academics_page_details_input}>
          <label>Minor Discipline</label>
          <div className={styles.undergraduate_cpi}>
            {authData.minor?.discipline ? authData.minor?.discipline : "-"}
          </div>
        </div>
        {/* </div> */}

        <div className={styles.wrongcpi + " mt-6"}>
          <div className={styles.wrongcpi_image}>
            <img src={Shape} alt="shape" />
          </div>
          <div className={styles.wrongcpi_email}>
            Academics data is non-editable. If you find any data shown above
            wrong, send your query at{" "}
            <a href="mailto:placement@iitg.ac.in">
              placement@iitg.ac.in
            </a>
          </div>
        </div>
      </div>
      {/* </div> */}
      {/* <SaveChangesModal setOpenModal={setSaveModal} profile={profile} openModal={saveModal} title={"Save Changes"}/> */}
    </>
  );
};

export default AcademicsScreen;
