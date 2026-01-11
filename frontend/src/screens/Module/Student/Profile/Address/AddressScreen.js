import React, { useEffect, useRef, useState } from "react";
import InputField from "../../../../../components/global/input/CustomInput";
import styles from "./AddressScreen.module.css";
import SaveChangesModal from "../../../../../components/Student/Profile/SaveChangesModal";
import { setStudProfSaveOpen } from "../../../../../redux/slices/modalSlice";
import { useDispatch, useSelector } from "react-redux";
import { Validators } from "../../../../../utils/validate";
import showToast from "../../../../../utils/showToast";
import checkField from "../../../../../utils/checkField";

const AddressScreen = () => {
  const { authData, loading, error } = useSelector((state) => state.authData);
  const editDisabled = false;
  // const editDisabled = authData?.cv_verified || authData?.deadlines?.resume_deadline&&(new Date() > new Date(authData?.deadlines.resume_deadline));
  const [saveModal, setSaveModal] = useState(false);
  const flat_ref = useRef();
  const dispatch = useDispatch();
  const area_ref = useRef();
  const city_ref = useRef();
  const state_ref = useRef();
  const pincode_ref = useRef();
  const [profile, setProfile] = useState({});

  const handleClick = () => {
    let req_refs = [flat_ref, area_ref, city_ref, state_ref, pincode_ref];
    if (!checkField(req_refs)) {
      showToast({ msg: "Please fill the required fields.", type: "error" });
      return;
    }
    dispatch(setStudProfSaveOpen(true));
    setProfile({
      flat_no: flat_ref.current.value,
      address: area_ref.current.value,
      city: city_ref.current.value,
      state: state_ref.current.value,
      pincode: pincode_ref.current.value,
    });
  };

  return (
    <>
      <div className={styles.address_page}>
        <div className={styles.address_page_extradetails}>
          <div className={styles.address_page_details}>
            <InputField
              inputRef={flat_ref}
              type={"text"}
              value={authData.flat_no ? authData.flat_no : ""}
              label={"Flat / House No and Name"}
              placeholder={"Enter your flat"}
              classNameDiv={styles.address_page_details_1_input}
              classNameInput={styles.address_page_details_1_input_input}
              classNameError={styles.address_page_details_1_input_error}
              extraProps={{
                disabled: editDisabled,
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
          <div className={styles.address_page_details}>
            <div className={styles.address_page_details_1_input}>
              <label>
                <div>
                  Area / Street / Sector / Village
                  <span className="text-red-500"> *</span>
                </div>
              </label>
              <textarea
                ref={area_ref}
                rows={3}
                className={styles.address_page_details_1_input_textarea}
                disabled={editDisabled}
                defaultValue={authData.address ? authData.address : ""}
              ></textarea>
            </div>
          </div>
          <div className={styles.address_page_details}>
            <InputField
              inputRef={city_ref}
              type={"text"}
              value={authData.city ? authData.city : ""}
              label={"City / District / Town"}
              placeholder={"Enter your city"}
              classNameDiv={styles.address_page_details_1_input}
              classNameInput={styles.address_page_details_1_input_input}
              classNameError={styles.address_page_details_1_input_error}
              extraProps={{
                disabled: editDisabled,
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
          <div className={styles.address_page_details}>
            <InputField
              inputRef={state_ref}
              type={"text"}
              value={authData.state ? authData.state : ""}
              label={"State"}
              placeholder={"Enter your state"}
              classNameDiv={styles.address_page_details_1_input}
              classNameInput={styles.address_page_details_1_input_input}
              classNameError={styles.address_page_details_1_input_error}
              extraProps={{
                disabled: editDisabled,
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
          <div className={styles.address_page_details}>
            <InputField
              inputRef={pincode_ref}
              extraProps={{
                min: "0",
                disabled: editDisabled,
              }}
              type={"number"}
              value={authData.pincode ? authData.pincode : ""}
              label={"Pincode"}
              placeholder={"Enter your pincode"}
              classNameDiv={styles.address_page_details_1_input}
              classNameInput={styles.address_page_details_1_input_input}
              classNameError={styles.address_page_details_1_input_error}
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
        <div className={styles.address_page_details_save}>
          <button
            className={styles.address_page_details_save_button}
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

export default AddressScreen;
