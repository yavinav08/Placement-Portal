import React, { useEffect, useRef, useState } from "react";
import InputField from "../../../../../components/global/input/CustomInput";
import CustomSelect from "../../../../../components/global/CustomSelect/CustomSelectComponent";
import SaveChangesModal from "../../../../../components/Student/Profile/SaveChangesModal";
import styles from "./BasicInfoScreen.module.css";
import { useSelector, useDispatch } from "react-redux";
import { setStudProfSaveOpen } from "../../../../../redux/slices/modalSlice";
import { Validators } from "../../../../../utils/validate";
import moment from "moment";
import checkField from "../../../../../utils/checkField";
import showToast from "../../../../../utils/showToast";

const BasicInfoScreen = () => {
  const [saveModal, setSaveModal] = useState(false);
  const { authData, loading, error } = useSelector((state) => state.authData);
  // const editDisabled = false;
  const editDisabled =
    authData?.cv_verified ||
    (authData?.deadlines?.resume_deadline &&
      new Date() > new Date(authData?.deadlines.resume_deadline));
  const dispatch = useDispatch();
  const email_ref = useRef();
  const altemail_ref = useRef();
  const roll_ref = useRef();
  const mob_ref = useRef();
  const altmob_ref = useRef();
  const dob_ref = useRef();
  const gender_ref = useRef();
  const nationality_ref = useRef();
  const hostel_ref = useRef();
  const roomno_ref = useRef();
  const mobhome_ref = useRef();
  const linkedin_ref = useRef();
  const category_ref = useRef();
  const disability_ref = useRef();
  const [profile, setProfile] = useState({});
  const handleClick = () => {
    let req_refs = [
      { current: { value: gender_ref.current.state.selectValue[0]?.value } },
      { current: { value: hostel_ref.current.state.selectValue[0]?.value } },
      { current: { value: category_ref.current.state.selectValue[0]?.value } },
      roomno_ref,
      altemail_ref,
      mob_ref,
      dob_ref,
    ];

    if (!checkField(req_refs)) {
      showToast({ msg: "Please fill the required fields.", type: "error" });
      return;
    }
    dispatch(setStudProfSaveOpen(true));
    setProfile({
      gender: gender_ref.current.state.selectValue[0]
        ? gender_ref.current.state.selectValue[0].value
        : authData.gender,
      hostel: hostel_ref.current.state.selectValue[0]
        ? hostel_ref.current.state.selectValue[0].value
        : authData.hostel,
      nationality: nationality_ref.current.value,
      alt_email: altemail_ref.current.value,
      mobile_campus: mob_ref.current.value,
      disability: disability_ref.current.state.selectValue[0]
        ? disability_ref.current.state.selectValue[0].value
        : authData.disability,
      linkedin_url: linkedin_ref.current.value,
      category: category_ref.current.state.selectValue[0]
        ? category_ref.current.state.selectValue[0].value
        : authData.category,
      mobile_home: mobhome_ref.current.value,
      dob: dob_ref.current.value,
      mobile_campus_alt: altmob_ref.current.value,
      room_number: roomno_ref.current.value,
    });
  };

  const [hostel, setHostel] = useState(authData?.hostel);
  const [category, setCategory] = useState(authData?.category);
  const [gender, setGender] = useState(authData?.gender);
  const [disability, setDisability] = useState(authData?.disability);

  const hostelOptions = [
    { value: "Barak", label: "Barak" },
    { value: "Brahmaputra", label: "Brahmaputra" },
    { value: "Dibang", label: "Dibang" },
    { value: "Dhansiri", label: "Dhansiri" },
    { value: "Disang", label: "Disang" },
    { value: "Dihing", label: "Dihing" },
    { value: "Kameng", label: "Kameng" },
    { value: "Kapili", label: "Kapili" },
    { value: "Lohit", label: "Lohit" },
    { value: "Manas", label: "Manas" },
    { value: "Married Scholars Hostel", label: "Married Scholars Hostel" },
    { value: "Siang", label: "Siang" },
    { value: "Subansiri", label: "Subansiri" },
    { value: "Umiam", label: "Umiam" },
    { value: "Non Hosteller", label: "Non Hosteller" },
  ];
  const genderOptions = [
    { value: "Male", label: "Male" },
    { value: "Female", label: "Female" },
  ];

  const disabilityOptions = [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" },
  ];

  const categoryOptions = [
    { value: "General", label: "General" },
    { value: "SC", label: "SC" },
    { value: "ST", label: "ST" },
    { value: "Gen-EWS", label: "Gen-EWS" },
    { value:  "OBC-NCL", label: "OBC-NCL"},
    { value: "General-PwD", label: "General-PwD"},
    { value: "SC-PwD", label: "SC-PwD"},
    { value: "ST-PwD", label: "ST-PwD"},
    { value: "OBC-PwD", label: "OBC-PwD"},
    { value: "EWS-PwD", label: "EWS-PwD"},
  ];

  useEffect(() => {
    if (authData) {
      setHostel(authData.hostel);
      setGender(authData.gender);
      setDisability(authData.disability);
      setCategory(authData.category);
    }
  }, [authData]);

  return (
    <>
      <div className={styles.basic_info_page}>
        <div className={styles.basic_info_details_name}>
          <div className={styles.basic_info_details_name_label}>Name</div>
          <div className={styles.basic_info_details_name_value}>
            {loading ? "loading..." : authData?.name || authData?.email}
          </div>
        </div>
        <div className={styles.basic_info_details_extraDetails}>
          {/* {editDisabled && <div>Some fields are disabled </div>} */}
          <div className={styles.basic_info_details_extraDetails_1}>
            <InputField
              inputRef={email_ref}
              type={"email"}
              value={authData.email ? authData.email : ""}
              label={"Webmail"}
              placeholder={"Enter your Webmail"}
              classNameDiv={styles.basic_info_details_extraDetails_1_input}
              classNameInput={
                styles.basic_info_details_extraDetails_1_input_input
              }
              classNameError={
                styles.basic_info_details_extraDetails_1_input_error
              }
              extraProps={{ disabled: true }}
            />
            <InputField
              inputRef={altemail_ref}
              type={"email"}
              value={authData.alt_email ? authData.alt_email : ""}
              label={"Alternate Email"}
              placeholder={"Enter your Alternate Email"}
              classNameDiv={styles.basic_info_details_extraDetails_1_input}
              classNameInput={
                styles.basic_info_details_extraDetails_1_input_input
              }
              classNameError={
                styles.basic_info_details_extraDetails_1_input_error
              }
              extraProps={{
                disabled: false,
              }}
              validators={[
                {
                  check: Validators.email,
                  message: "Please enter valid email",
                },
              ]}
              isRequired={true}
            />
          </div>
          <div className={styles.basic_info_details_extraDetails_1}>
            <InputField
              inputRef={roll_ref}
              type={"number"}
              value={authData.roll_number ? authData.roll_number : ""}
              label={"Roll No"}
              placeholder={"Enter your Roll No"}
              classNameDiv={styles.basic_info_details_extraDetails_1_input}
              classNameInput={
                styles.basic_info_details_extraDetails_1_input_input
              }
              classNameError={
                styles.basic_info_details_extraDetails_1_input_error
              }
              extraProps={{ disabled: true }}
              isRequired={true}
            />
            <InputField
              inputRef={mob_ref}
              type={"number"}
              value={authData.mobile_campus ? authData.mobile_campus : ""}
              label={"Mobile (Campus)"}
              placeholder={"Enter your Mobile Number"}
              classNameDiv={styles.basic_info_details_extraDetails_1_input}
              classNameInput={
                styles.basic_info_details_extraDetails_1_input_input
              }
              classNameError={
                styles.basic_info_details_extraDetails_1_input_error
              }
              extraProps={{
                disabled: false,
              }}
              isRequired={true}
            />
          </div>
          <div className={styles.basic_info_details_extraDetails_1}>
            <CustomSelect
              inputRef={gender_ref}
              value={genderOptions.find((el) => el.value === gender)}
              label={"Gender"}
              {...(!editDisabled ? { onChange: setGender } : {})}
              isLabel={true}
              multi={false}
              options={genderOptions}
              className={styles.basic_info_details_extraDetails_1_input}
              selectClassName={styles.select_styling}
              isRequired={true}
            />
            <InputField
              inputRef={altmob_ref}
              type={"number"}
              value={
                authData.mobile_campus_alt ? authData.mobile_campus_alt : ""
              }
              label={"Mobile (Alternative)"}
              placeholder={"Enter your Mobile Number"}
              classNameDiv={styles.basic_info_details_extraDetails_1_input}
              classNameInput={
                styles.basic_info_details_extraDetails_1_input_input
              }
              classNameError={
                styles.basic_info_details_extraDetails_1_input_error
              }
              extraProps={{
                disabled: false,
                min: 0,
              }}
            />
          </div>

          <div className={styles.basic_info_details_extraDetails_1}>
            <InputField
              inputRef={dob_ref}
              type={"date"}
              value={
                authData?.dob && moment.utc(authData?.dob).format("YYYY-MM-DD")
              }
              label={"Date of Birth"}
              placeholder={""}
              classNameDiv={styles.basic_info_details_extraDetails_1_input}
              classNameInput={
                styles.basic_info_details_extraDetails_1_input_input
              }
              classNameError={
                styles.basic_info_details_extraDetails_1_input_error
              }
              extraProps={{
                disabled: editDisabled,
              }}
              isRequired={true}
            />

            <InputField
              inputRef={mobhome_ref}
              type={"number"}
              value={authData.mobile_home ? authData.mobile_home : ""}
              label={"Mobile (Home)"}
              placeholder={"Enter your Mobile Number"}
              classNameDiv={styles.basic_info_details_extraDetails_1_input}
              classNameInput={
                styles.basic_info_details_extraDetails_1_input_input
              }
              classNameError={
                styles.basic_info_details_extraDetails_1_input_error
              }
              extraProps={{
                disabled: false,
                min: 0,
              }}
            />
          </div>
          <div className={styles.basic_info_details_extraDetails_1}>
            <InputField
              inputRef={nationality_ref}
              type={"text"}
              value={authData.nationality ? authData.nationality : ""}
              label={"Nationality"}
              placeholder={"Enter your nationality"}
              classNameDiv={styles.basic_info_details_extraDetails_1_input}
              classNameInput={
                styles.basic_info_details_extraDetails_1_input_input
              }
              classNameError={
                styles.basic_info_details_extraDetails_1_input_error
              }
              extraProps={{
                disabled: editDisabled,
              }}
            />
            <InputField
              inputRef={linkedin_ref}
              type={"text"}
              value={authData.linkedin_url ? authData.linkedin_url : ""}
              label={"Linkedln Account Profile URL"}
              placeholder={"Enter the url"}
              classNameDiv={styles.basic_info_details_extraDetails_1_input}
              classNameInput={
                styles.basic_info_details_extraDetails_1_input_input
              }
              classNameError={
                styles.basic_info_details_extraDetails_1_input_error
              }
              validators={[
                {
                  check: Validators.url,
                  message: "Please enter valid Url",
                },
              ]}
              extraProps={{
                disabled: false,
              }}
            />
          </div>
          <div className={styles.basic_info_details_extraDetails_1}>
            <CustomSelect
              inputRef={disability_ref}
              value={disabilityOptions.find((el) => el.value === disability)}
              {...(!editDisabled ? { onChange: setDisability } : {})}
              label={"Do you need any special assistance (PwD)?"}
              isLabel={true}
              multi={false}
              options={disabilityOptions}
              className={styles.basic_info_details_extraDetails_1_input}
              selectClassName={styles.select_styling}
              isRequired={true}
            />
            <CustomSelect
              inputRef={category_ref}
              value={categoryOptions.find((el) => el.value === category)}
              {...(!editDisabled ? { onChange: setCategory } : {})}
              label={"Category"}
              isLabel={true}
              multi={false}
              options={categoryOptions}
              className={styles.basic_info_details_extraDetails_1_input}
              selectClassName={styles.select_styling}
              isRequired={true}
            />
          </div>
          <div className={styles.basic_info_details_extraDetails_1}>
            <CustomSelect
              inputRef={hostel_ref}
              value={hostelOptions.find((el) => el.value === hostel)}
              {...(!editDisabled ? { onChange: setHostel } : {})}
              label={"Hostel"}
              isLabel={true}
              multi={false}
              options={hostelOptions}
              className={styles.basic_info_details_extraDetails_1_input}
              selectClassName={styles.select_styling}
              isRequired={true}
            />
          </div>
          <div className={styles.basic_info_details_extraDetails_1}>
            <InputField
              inputRef={roomno_ref}
              type={"string"}
              value={authData.room_number ? authData.room_number : ""}
              label={"Room No"}
              placeholder={"Enter Hostel room no."}
              classNameDiv={styles.basic_info_details_extraDetails_1_input}
              classNameInput={
                styles.basic_info_details_extraDetails_1_input_input
              }
              classNameError={
                styles.basic_info_details_extraDetails_1_input_error
              }
              extraProps={{
                disabled: false,
              }}
              isRequired={true}
            />
          </div>
        </div>
        <div className={styles.basic_info_details_save}>
          <button
            className={styles.basic_info_details_save_button}
            //onClick={() => setSaveModal(!saveModal)}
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

export default BasicInfoScreen;
