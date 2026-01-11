import React, { useEffect, useRef, useState } from "react";
import InputField from "../../../../../components/global/input/CustomInput";
import CustomSelect from "../../../../../components/global/CustomSelect/CustomSelectComponent";
import styles from "./SchoolingScreen.module.css";
import SaveChangesModal from "../../../../../components/Student/Profile/SaveChangesModal";
import { setStudProfSaveOpen } from "../../../../../redux/slices/modalSlice";
import { useDispatch, useSelector } from "react-redux";
import { Validators } from "../../../../../utils/validate";
import checkField from "../../../../../utils/checkField";
import showToast from "../../../../../utils/showToast";

const SchoolingScreen = () => {
  const x_pass_year_ref = useRef();
  const x_percentage_ref = useRef();
  const x_board_ref = useRef();
  const x_exam_medium_ref = useRef();
  const xii_percentage_ref = useRef();
  const xii_pass_year_ref = useRef();
  const xii_exam_board_ref = useRef();
  const xii_exam_medium_ref = useRef();
  const gap_ref = useRef();
  const reason_gap_ref = useRef();
  const dispatch = useDispatch();

  const { authData, loading, error } = useSelector((state) => state.authData);
  // const editDisabled = false;
  const editDisabled = authData?.cv_verified || authData?.deadlines?.resume_deadline&&(new Date() > new Date(authData?.deadlines.resume_deadline))
  const [saveModal, setSaveModal] = useState(false);
  const [profile, setProfile] = useState({ schooling: {} });
  
  const handleClick = () => {

    let req_refs = [x_percentage_ref, x_pass_year_ref, x_board_ref, x_exam_medium_ref, xii_percentage_ref, xii_pass_year_ref, xii_exam_board_ref, xii_exam_medium_ref];

    if(!checkField(req_refs)){
      showToast({msg: "Please fill the required fields.", type:"error"})
      return;
    }

    dispatch(setStudProfSaveOpen(true));
    setProfile({
      schooling: {
        ...authData.schooling,
        x_percentage: x_percentage_ref.current.value,
        x_pass_year: x_pass_year_ref.current.value,
        x_board: x_board_ref.current.value,
        x_exam_medium: x_exam_medium_ref.current.value,
        xii_percentage: xii_percentage_ref.current.value,
        xii_pass_year: xii_pass_year_ref.current.value,
        xii_exam_board: xii_exam_board_ref.current.value,
        xii_exam_medium: xii_exam_medium_ref.current.value,
        gap: gap_ref.current.value,
        reason_gap: reason_gap_ref.current.value,
      },
    });
  };
  return (
    <>
      <div className={styles.schooling_page}>
        <div className={styles.schooling_page_schooldetails}>
          <div className={styles.schooling_page_10}>
            <div className={styles.schooling_page_10_heading}>Class 10th</div>
            <InputField
              inputRef={x_percentage_ref}
              type={"number"}
              value={authData.schooling ? authData.schooling.x_percentage : ""}
              label={"Percentage"}
              placeholder={"Enter your percentage"}
              classNameDiv={styles.schooling_page_10_1_input}
              classNameInput={styles.schooling_page_10_1_input_input}
              classNameError={styles.schooling_page_10_1_input_error}
              extraProps={{
                min:"0",
                disabled:editDisabled
              }}
              isRequired={true}
              validators={[
                {
                  check: Validators.required,
                  message: "This field is required",
                },
              ]}
            />
            <InputField
              inputRef={x_pass_year_ref}
              type={"number"}
              value={authData.schooling ? authData.schooling.x_pass_year : ""}
              label={"Examination Pass Year"}
              placeholder={"Enter your pass year"}
              classNameDiv={styles.schooling_page_10_1_input}
              classNameInput={styles.schooling_page_10_1_input_input}
              classNameError={styles.schooling_page_10_1_input_error}
              extraProps={{
                min:"0",
                disabled:editDisabled
              }}
              isRequired={true}
              validators={[
                {
                  check: Validators.required,
                  message: "This field is required",
                },
              ]}
            />
            <InputField
              inputRef={x_board_ref}
              type={"text"}
              value={authData.schooling ? authData.schooling.x_board : ""}
              label={"Examination Board"}
              placeholder={"Enter your board"}
              classNameDiv={styles.schooling_page_10_1_input}
              classNameInput={styles.schooling_page_10_1_input_input}
              extraProps={{
                disabled:editDisabled
              }}
              classNameError={styles.schooling_page_10_1_input_error}
              isRequired={true}
              validators={[
                {
                  check: Validators.required,
                  message: "This field is required",
                },
              ]}
            />
            <InputField
              inputRef={x_exam_medium_ref}
              type={"text"}
              value={authData.schooling ? authData.schooling.x_exam_medium : ""}
              label={"Examination Medium"}
              placeholder={"Enter your medium"}
              classNameDiv={styles.schooling_page_10_1_input}
              classNameInput={styles.schooling_page_10_1_input_input}
              classNameError={styles.schooling_page_10_1_input_error}
              extraProps={{
                disabled:editDisabled
              }}
              isRequired={true}
              validators={[
                {
                  check: Validators.required,
                  message: "This field is required",
                },
              ]}
            />
          </div>
          <div className={styles.schooling_page_12}>
            <div className={styles.schooling_page_12_heading}>Class 12th</div>
            <InputField
              inputRef={xii_percentage_ref}
              type={"number"}
              value={
                authData.schooling ? authData.schooling.xii_percentage : ""
              }
              label={"Percentage"}
              placeholder={"Enter your percentage"}
              classNameDiv={styles.schooling_page_12_1_input}
              classNameInput={styles.schooling_page_12_1_input_input}
              extraProps={{
                disabled:editDisabled
              }}
              classNameError={styles.schooling_page_12_1_input_error}
              isRequired={true}
              validators={[
                {
                  check: Validators.required,
                  message: "This field is required",
                },
              ]}
            />
            <InputField
              inputRef={xii_pass_year_ref}
              type={"number"}
              value={authData.schooling ? authData.schooling.xii_pass_year : ""}
              label={"Examination Pass Year"}
              placeholder={"Enter your pass year"}
              classNameDiv={styles.schooling_page_12_1_input}
              classNameInput={styles.schooling_page_12_1_input_input}
              classNameError={styles.schooling_page_12_1_input_error}
              extraProps={{
                disabled:editDisabled
              }}
              isRequired={true}
              validators={[
                {
                  check: Validators.required,
                  message: "This field is required",
                },
              ]}
            />
            <InputField
              inputRef={xii_exam_board_ref}
              type={"text"}
              value={
                authData.schooling ? authData.schooling.xii_exam_board : ""
              }
              label={"Examination Board"}
              placeholder={"Enter your board"}
              classNameDiv={styles.schooling_page_12_1_input}
              classNameInput={styles.schooling_page_12_1_input_input}
              classNameError={styles.schooling_page_12_1_input_error}
              extraProps={{
                disabled:editDisabled
              }}
              isRequired={true}
              validators={[
                {
                  check: Validators.required,
                  message: "This field is required",
                },
              ]}
            />
            <InputField
              type={"text"}
              inputRef={xii_exam_medium_ref}
              value={
                authData.schooling ? authData.schooling.xii_exam_medium : ""
              }
              label={"Examination Medium"}
              placeholder={"Enter your medium"}
              classNameDiv={styles.schooling_page_12_1_input}
              classNameInput={styles.schooling_page_12_1_input_input}
              classNameError={styles.schooling_page_12_1_input_error}
              extraProps={{
                disabled:editDisabled
              }}
              isRequired={true}
              validators={[
                {
                  check: Validators.required,
                  message: "This field is required",
                },
              ]}
            />
          </div>
        </div>
        <div className={styles.schooling_page_gap}>
          <div className={styles.schooling_page_gap_heading}>
            Other Information
          </div>
          <div className={styles.schooling_page_gap_year}>
            <InputField
              inputRef={gap_ref}
              type={"number"}
              value={authData.schooling ? authData.schooling.gap : null}
              label={"Gap in Study"}
              placeholder={"None"}
            
              classNameDiv={styles.schooling_page_12_1_input}
              classNameInput={styles.schooling_page_12_1_input_input}
              classNameError={styles.schooling_page_12_1_input_error}
              extraProps={{
                min:"0",
                disabled:editDisabled
              }}
            />
          </div>{" "}
          <div className={styles.schooling_page_gap_input}>
            <label>Reason For Gap in Study</label>
            <textarea
              ref={reason_gap_ref}
              rows={3}
              disabled={editDisabled}
              className={styles.schooling_page_gap_input_textarea}
             
             defaultValue={authData?.schooling?.reason_gap}
            >
            </textarea>
          </div>
        </div>

        <div className={styles.schooling_page_save}>
          <button
            className={styles.schooling_page_save_button}
            onClick={handleClick}
          >
            Save Changes
          </button>
        </div>
      </div>
      <SaveChangesModal
        setOpenModal={setSaveModal}
        openModal={saveModal}
        title={"Save Changes"}
        profile={profile}
      />
    </>
  );
};

export default SchoolingScreen;
