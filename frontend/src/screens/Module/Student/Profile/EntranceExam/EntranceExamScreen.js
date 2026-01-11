import React, { useEffect, useRef, useState } from "react";
import InputField from "../../../../../components/global/input/CustomInput";
import CustomSelect from "../../../../../components/global/CustomSelect/CustomSelectComponent";
import styles from "./EntranceExamScreen.module.css";
import SaveChangesModal from "../../../../../components/Student/Profile/SaveChangesModal";
import { setStudProfSaveOpen } from "../../../../../redux/slices/modalSlice";
import { useDispatch, useSelector } from "react-redux";

const EntranceExamScreen = () => {
  const [saveModal, setSaveModal] = useState(false);
  const entrance_examination_ref = useRef();
  const jee_ma_gate_rank_ref = useRef();
  const rank_category_ref = useRef();
  const dispatch = useDispatch();
  const { authData } = useSelector((state) => state.authData);
  // const editDisabled = false;
  const editDisabled =
    authData?.cv_verified ||
    (authData?.deadlines?.resume_deadline &&
      new Date() > new Date(authData?.deadlines.resume_deadline));

  const [profile, setProfile] = useState({});
  const [category, setCategory] = useState(authData?.rank_category);
  const [exam, setExam] = useState(authData?.entrance_examination);
  const handleClick = () => {
    dispatch(setStudProfSaveOpen(true));
    if (exam != "No entrance" && exam!="CAT") {
      setProfile({
        entrance_examination: entrance_examination_ref.current.state
          .selectValue[0]
          ? entrance_examination_ref.current.state.selectValue[0].value
          : authData.entrance_examination,
        jee_ma_gate_rank: jee_ma_gate_rank_ref.current.value,
        rank_category: rank_category_ref.current.state.selectValue[0]
          ? rank_category_ref.current.state.selectValue[0].value
          : authData.rank_category,
      });
    }else if(exam =="CAT"){
      setProfile({
        entrance_examination: entrance_examination_ref.current.state
          .selectValue[0]
          ? entrance_examination_ref.current.state.selectValue[0].value
          : authData.entrance_examination,
        jee_ma_gate_rank: jee_ma_gate_rank_ref.current.value,
        rank_category: authData.rank_category,
      });
    } else {
      setProfile({
        entrance_examination: entrance_examination_ref.current.state
          .selectValue[0]
          ? entrance_examination_ref.current.state.selectValue[0].value
          : authData.entrance_examination,
        jee_ma_gate_rank: null,
        rank_category: authData.rank_category,
      });
    }
  };

  useEffect(() => {
    if (authData && authData.rank_category) setCategory(authData.rank_category);
    if (authData && authData.entrance_examination)
      setExam(authData.entrance_examination);
    // console.log(exam);
  }, [authData]);

  const categoryOptions = [
    { value: "OPEN", label: "OPEN" },
    { value: "OPEN-PwD", label: "OPEN-PwD" },
    { value: "GEN-EWS", label: "GEN-EWS" },
    { value: "GEN-EWS-PwD", label: "GEN-EWS-PwD" },
    { value: "OBC-NCL", label: "OBC-NCL" },
    { value: "OBC-NCL-PwD", label: "OBC-NCL-PwD" },
    { value: "SC", label: "SC" },
    { value: "SC-PwD", label: "SC-PwD" },
    { value: "ST-PwD", label: "ST-PwD" },
    { value: "ST", label: "ST" },
  ];

  const examOptions = [
    {
      value: "No entrance",
      label: "No entrance",
    },
    { value: "JEE ADVANCED", label: "JEE ADVANCED" },
    { value: "GATE", label: "GATE" },
    { value: "UCEED", label: "UCEED" },
    { value: "CEED", label: "CEED" },
    { value: "JAM", label: "JAM" },
    { value: "UGC-NET", label: "UGC-NET" },
    { value: "CAT", label: "CAT"},
    { value: "CSIR", label: "CSIR" },
    { value: "Other", label: "Other" },
  ];
  return (
    <>
      <div className={styles.entrance_exam_page}>
        <div className={styles.entrance_exam_page_extradetails}>
          <div className={styles.entrance_exam_page_details}>
            <CustomSelect
              inputRef={entrance_examination_ref}
              value={examOptions.find((el) => el.value === exam)}
              //onChange={setExamState}
              label={"Select Examination"}
              isLabel={true}
              multi={false}
              options={examOptions}
              className={styles.entrance_exam_page_details_input}
              selectClassName={styles.select_styling}
              disabled={editDisabled}
              {...(!editDisabled ? { onChange: setExam } : {})}
            />
          </div>
          {exam && exam != "No entrance" && exam !="CAT" && (
            <div className={styles.entrance_exam_page_details}>
              <CustomSelect
                inputRef={rank_category_ref}
                value={categoryOptions.find((el) => el.value === category)}
                onChange={setCategory}
                label={"Rank Category"}
                isLabel={true}
                multi={false}
                options={categoryOptions}
                className={styles.entrance_exam_page_details_input}
                selectClassName={styles.select_styling}
                disabled={editDisabled}
                {...(!editDisabled ? { onChange: setCategory } : {})}
              />
            </div>
          )}
          {exam != "No entrance" && exam !="CAT" && (
            <div className={styles.entrance_exam_page_details}>
              <InputField
                inputRef={jee_ma_gate_rank_ref}
                type={"number"}
                value={
                  authData.jee_ma_gate_rank ? authData.jee_ma_gate_rank : ""
                }
                label={"Examination Category Rank"}
                placeholder={"Enter your rank"}
                classNameDiv={styles.entrance_exam_page_details_input}
                classNameInput={styles.entrance_exam_page_details_input_input}
                classNameError={styles.entrance_exam_page_details_input_error}
                extraProps={{
                  disabled: editDisabled,
                }}
              />
            </div>
          )}
          {exam == "CAT" && (
            <div className={styles.entrance_exam_page_details}>
              <InputField
                inputRef={jee_ma_gate_rank_ref}
                type={"number"}
                value={
                  authData.jee_ma_gate_rank ? authData.jee_ma_gate_rank : ""
                }
                label={"Examination Percentile"}
                placeholder={"Enter your percentile"}
                classNameDiv={styles.entrance_exam_page_details_input}
                classNameInput={styles.entrance_exam_page_details_input_input}
                classNameError={styles.entrance_exam_page_details_input_error}
                extraProps={{
                  disabled: editDisabled,
                }}
              />
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-4">
          <div className={styles.entrance_exam_page_save}>
            <button
              className={styles.entrance_exam_page_save_button}
              onClick={handleClick}
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
      <SaveChangesModal
        setOpenModal={setSaveModal}
        profile={profile}
        openModal={saveModal}
        title={"Complete registration"}
      />
    </>
  );
};

export default EntranceExamScreen;
