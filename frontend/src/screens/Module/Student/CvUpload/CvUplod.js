import moment from "moment";
import React from "react";
import { useRef, useState } from "react";
import CvBuilder from "./CvBuilder";
import styles from "../Profile/BasicInfo/BasicInfoScreen.module.css";
import { Helmet } from "react-helmet";
import { useSelector } from "react-redux";
import UploadCVItem from "./UploadCVItem";
import InputField from "../../../../components/global/input/CustomInput";
import { Validators } from "../../../../utils/validate";
import checkField from "../../../../utils/checkField";
// import showToast from "../../../../../utils/showToast";
import { BACKEND_API } from "../../../../constant";
import axios from "axios";
import showToast, { showError } from "../../../../utils/showToast";

const CvUpload = () => {
  const authData = useSelector((state) => state.authData.authData);
  const [cvlink, setcvlink] = useState("Upload CV");
  const deadlineExceeded =
    authData?.deadlines?.resume_deadline &&
    new Date() > new Date(authData?.deadlines.resume_deadline);
  const drive_ref = useRef();
  const portfolio_ref = useRef();

  const giveCV = (cv) => {
    if (cv == "Build CV") {
      return (
        <div className="w-full">
          <CvBuilder></CvBuilder>
        </div>
      )
    }
    if (cv == "Upload CV") {
      return (
        <div className="w-full pb-4">
          {!authData?.cv_verified && (
            <div className="border-l-[5px] border-[#2164E8] bg-white w-full mt-5 px-5 py-4">
              <div className="flex items-center">
                <svg
                  width="18"
                  height="17"
                  viewBox="0 0 18 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.00024 5.69871C9.30399 5.69871 9.55024 5.94495 9.55024 6.24871V10.6487C9.55024 10.9525 9.30399 11.1987 9.00024 11.1987C8.69648 11.1987 8.45024 10.9525 8.45024 10.6487V6.24871C8.45024 5.94495 8.69648 5.69871 9.00024 5.69871ZM9.00024 13.9487C9.45587 13.9487 9.82524 13.5793 9.82524 13.1237C9.82524 12.6681 9.45587 12.2987 9.00024 12.2987C8.5446 12.2987 8.17524 12.6681 8.17524 13.1237C8.17524 13.5793 8.5446 13.9487 9.00024 13.9487ZM7.5545 1.13608C8.18138 -0.00369257 9.81913 -0.00369677 10.446 1.13608L17.6606 14.2535C18.2654 15.3532 17.4699 16.6987 16.2149 16.6987H1.78565C0.530657 16.6987 -0.264911 15.3532 0.339895 14.2535L7.5545 1.13608ZM9.48217 1.66619C9.27321 1.28627 8.72729 1.28627 8.51833 1.6662L1.30373 14.7837C1.10213 15.1502 1.36732 15.5987 1.78565 15.5987H16.2149C16.6332 15.5987 16.8984 15.1502 16.6968 14.7837L9.48217 1.66619Z"
                    fill="#D83B01"
                  />
                </svg>

                {!deadlineExceeded && (
                  <div className="font-[600] text-[16px] text-[#D83B01] ml-2 flex flex-wrap">
                    Deadline for CV Upload:{" "}
                    {moment
                      .utc(authData?.deadlines?.resume_deadline)
                      .format("HH:mm:ss DD/MM/YYYY")}
                  </div>
                )}
                {deadlineExceeded && (
                  <div className="font-[600] text-[16px] text-[#D83B01] ml-2 flex flex-wrap">
                    Deadline for CV Upload has passed!
                  </div>
                )}
              </div>
            </div>
          )}
          <div className="flex flex-col min-h-fit">
            <UploadCVItem name="CV1" type="tech" />
            <UploadCVItem name="CV2" type="non_tech" />
            <UploadCVItem name="CV3" type="core" />
          </div>
          <div className="flex flex-col min-h-fit pl-16">
            <InputField
              key={2}
              isRequired={true}
              value={authData.cv ? authData.cv.drive_Link : ""}
              label={"Google Drive Link for CV Verification. Please Make sure the Link is publicly accessible."}
              placeholder={"Enter drive link for CV verification"}
              type={"text"}
              inputRef={drive_ref}
              validators={[
                {
                  check: Validators.required,
                  message: "This field is required",
                },
                {
                  check: Validators.url,
                  message: "Please enter a valid url",
                },
              ]}
              classNameDiv={styles.basic_info_details_cv_drive_link_input}
              classNameInput={
                styles.basic_info_details_extraDetails_1_input_input
              }
              classNameError={
                styles.basic_info_details_extraDetails_1_input_error
              }
              classNameLabel="font-semibold block pb-1 mt-4"
            />
            <div className="my-2">
              {/* dummy div for space */}
            </div>
            <div className={styles.basic_info_details_save}>
              <button
                className={styles.basic_info_details_save_button}
                //onClick={() => setSaveModal(!saveModal)}
                onClick={handleClick}
              >
                Submit Drive Link
              </button>
            </div>
          </div>
          <div className="flex flex-col min-h-fit pl-16">
            <InputField
              key={3}
              isRequired={false}
              value={authData.cv ? authData.cv.portfolio_Link : ""}
              label={"Link for Portfolio. Please Make sure the Link is publicly accessible. (Only for design students)"}
              placeholder={"Enter drive link for Portfolio"}
              type={"text"}
              inputRef={portfolio_ref}
              validators={[
                {
                  check: Validators.required,
                  message: "This field is required",
                },
                {
                  check: Validators.url,
                  message: "Please enter a valid url",
                },
              ]}
              classNameDiv={styles.basic_info_details_cv_drive_link_input}
              classNameInput={
                styles.basic_info_details_extraDetails_1_input_input
              }
              classNameError={
                styles.basic_info_details_extraDetails_1_input_error
              }
              classNameLabel="font-semibold block pb-1 mt-4"
            />
            <div className="my-2">
            </div>
            <div className={styles.basic_info_details_save}>
              <button
                className={styles.basic_info_details_save_button}
                //onClick={() => setSaveModal(!saveModal)}
                onClick={handleClickPortfolio}
              >
                Submit Portfolio
              </button>
            </div>
          </div>
        </div>
      )
    }
  };

  const handleClick = () => {

    if (drive_ref.current.value == null || drive_ref.current.value == '') {
      showToast({ msg: "Please fill the required fields.", type: "error" });
      return;
    }
    const driveURL = { "url": drive_ref.current.value };
    axios
      .post(`${BACKEND_API}/student/Drive/`, driveURL, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      })
      .then((response) => {
        // successfully uploaded response
        const data = response.data;
        // console.log(data);
        if (data.status === "success") {
          // console.log('success');
          showToast({ msg: "Drive Link Uploaded", type: "success" });
        } else {
          showError({ response: response });
        }
      })
      .catch((error) => {
        showError(error);
      });

  };
  const handleClickPortfolio = () => {
    if (portfolio_ref.current.value == null || portfolio_ref.current.value == '') {
      showToast({ msg: "Please fill the required fields.", type: "error" });
      return;
    }
    const portfolioURL = { "url": portfolio_ref.current.value };
    axios
      .post(`${BACKEND_API}/student/PortFolioDrive/`, portfolioURL, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      })
      .then((response) => {
        const data = response.data;
        // console.log(data);
        if (data.status === "success") {
          // console.log('success');
          showToast({ msg: "Portfolio Link Uploaded", type: "success" });
        } else {
          showError({ response: response });
        }
      })
      .catch((error) => {
        showError(error);
      });

  };
  return (
    <>
      <Helmet>
        <title>CV Upload | Placement Portal</title>
      </Helmet>

      <div className="flex flex-col px-6 py-2">
        <div className="py-2 mb-4  bg-white">

          <div className="mb-4 bg-white flex flex-row items-stretch ">
            <div className="w-full self-center font-semibold text-[1.8rem] sm:text-[1.9rem] px-4 pb-2 border-b-2">
              CV Section
            </div>
          </div>

          <div className=" bg-white w-full border-b-2  border-[#E9E9EB]">
            <div className="flex flex-col justify-between md:pd-6 md:flex-row w-full ">
              <div className="flex flex-col  sm:flex-row">
                <div className="flex flex-col mb-4 sm:mb-0">
                  <div
                    className="place-self-center flex justify-center font-semibold text-normal px-5 w-full sm:w-48 cursor-pointer pb-2"
                    style={{
                      borderBottom:
                        cvlink == "Build CV"
                          ? "  2px solid #2164E8"
                          : "",
                    }}
                    onClick={() => setcvlink("Build CV")}
                  >
                    Build CV
                  </div>
                </div>
                <div className="flex flex-col mx-2">
                  <div
                    className="place-self-center flex justify-center  font-semibold text-normal px-5 w-full sm:w-52 cursor-pointer pb-2 "
                    onClick={() => setcvlink("Upload CV")}
                    style={{
                      borderBottom:
                        cvlink == "Upload CV"
                          ? "  2px solid #2164E8"
                          : "",
                    }}
                  >
                    Upload CV
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[70%] overflow-y-auto">
            {giveCV(cvlink)}
          </div>
        </div>
      </div>

    </>
  );
};

export default CvUpload;
