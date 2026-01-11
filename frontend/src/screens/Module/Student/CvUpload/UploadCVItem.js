import { useDispatch, useSelector } from "react-redux";
import { useState, useRef, useEffect } from "react";
import { BACKEND_API } from "../../../../constant";
import axios from "axios";
import showToast, { showError } from "../../../../utils/showToast";
import { setCVData } from "../../../../redux/slices/authSlice";

const UploadCVItem = (props) => {
  const [uploadState, setUploadState] = useState(false);
  const authData = useSelector((state) => state.authData.authData);
  const editDisabled =
    authData?.cv_verified || !authData?.deadlines?.accept_resume;
  const dispatch = useDispatch();
  const submitForm = (uploadFile) => {
    if (uploadFile == null) {
      return;
    }
    const dataArray = new FormData();
    dataArray.append("file", uploadFile);
    dataArray.append("type", props.type);
    showToast({
      msg: "Uploading..",
      type: "loading",
    });
    axios
      .post(`${BACKEND_API}/student/CV/${props.type}`, dataArray, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      })
      .then((response) => {
        // successfully uploaded response
        const data = response.data;
        if (data.status === "success") {
          setUploadState(true);
          dispatch(setCVData({ [props.type]: data.data?.cv[props.type] }));
          showToast({
            msg: "CV Uploaded Successfuly",
            type: "success",
          });
        } else {
          showError({ response: response });
        }
      })
      .catch((error) => {
        showError(error);
      });
  };
  if (!uploadState && authData.cv && authData.cv[props.type]) {
    setUploadState(true);
  }
  const ref = useRef();
  const formRef = useRef();

  return (
    <>
      <div className="md:grid flex flex-col grid-flow-col grid-cols-5 gap-4 items-center py-4 md:py-0 md:items-stretch md:h-24 mt-8 bg-white lg:px-4 px-2 rounded">
        {/* <div className="flex justify-between gap-4 items-stretch h-24 mt-8 bg-white lg:px-4 px-2 rounded"> */}
        <div className="flex col-span-1 gap-4 items-stretch">
          <div
            className={`flex flex-col place-self-center ml-2 ${
              uploadState ? "visible" : "invisible"
            }`}
          >
            <svg
              width="22"
              height="17"
              viewBox="0 0 22 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21.5801 1.09979C22.0773 1.6273 22.0527 2.45796 21.5252 2.95513L7.64799 16.0344C7.05951 16.5891 6.13573 16.572 5.56817 15.996L0.877575 11.2354C0.368822 10.719 0.374976 9.88804 0.89132 9.37929C1.40767 8.87053 2.23867 8.87669 2.74742 9.39303L6.65718 13.3611L19.7248 1.04487C20.2523 0.5477 21.083 0.572288 21.5801 1.09979Z"
                fill="#00CC52"
              />
            </svg>
          </div>
          <div className="flex flex-col place-self-center ">
            <div className="font-semibold text-xl">{props.name}</div>
            <div
              className={`${
                uploadState ? "text-[#8D9096]" : "text-[#BCBEC2]"
              } font-semibold text-lg`}
            >
              {uploadState ? "Uploaded" : "Yet to upload"}
            </div>
          </div>
        </div>

        <div className="flex self-center col-span-1">
          <button className="flex flex-col bg-white items-stretch">
            <div className=" self-center">
              <svg
                width="17"
                height="18"
                viewBox="0 0 19 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M17.5 18C17.5 18.275 17.276 18.5 17 18.5H11.2678C10.9806 19.051 10.6168 19.5557 10.1904 20H17C18.104 20 19 19.104 19 18V7.828C19 7.298 18.789 6.789 18.414 6.414L12.585 0.586C12.57 0.571048 12.5531 0.55808 12.5363 0.545195C12.5238 0.535674 12.5115 0.526198 12.5 0.516C12.429 0.452 12.359 0.389 12.281 0.336C12.2557 0.318941 12.2281 0.305475 12.2005 0.292071C12.1845 0.284259 12.1685 0.276469 12.153 0.268C12.1363 0.258594 12.1197 0.248967 12.103 0.239326C12.0488 0.20797 11.9944 0.176475 11.937 0.152C11.74 0.0699999 11.528 0.029 11.313 0.0139999C11.2933 0.0127423 11.2738 0.0100789 11.2542 0.00740933C11.2271 0.00371051 11.1999 0 11.172 0H5C3.896 0 3 0.896 3 2V9.49816C3.47417 9.30042 3.97679 9.15724 4.5 9.07645V2C4.5 1.725 4.724 1.5 5 1.5H11V6C11 7.104 11.896 8 13 8H17.5V18ZM12.5 2.621L16.378 6.5H13C12.724 6.5 12.5 6.275 12.5 6V2.621Z"
                  fill="#353B47"
                />
                <path
                  d="M11 15.5C11 18.5376 8.53757 21 5.5 21C2.46243 21 0 18.5376 0 15.5C0 12.4624 2.46243 10 5.5 10C8.53757 10 11 12.4624 11 15.5ZM8.85355 13.1464C8.65829 12.9512 8.34171 12.9512 8.14645 13.1464L4.5 16.7929L2.85355 15.1464C2.65829 14.9512 2.34171 14.9512 2.14645 15.1464C1.95118 15.3417 1.95118 15.6583 2.14645 15.8536L4.14645 17.8536C4.34171 18.0488 4.65829 18.0488 4.85355 17.8536L8.85355 13.8536C9.04882 13.6583 9.04882 13.3417 8.85355 13.1464Z"
                  fill="#353B47"
                />
              </svg>
            </div>
          </button>
          <div
            className={`text-lg ml-2 ${
              uploadState ? "text-black" : "text-[#BCBEC2]"
            } font-semibold`}
          >
            {uploadState ? (
              <div className="flex flex-col">
                {authData.roll_number || props.type}.pdf
                <a
                  // href={`${BACKEND_API}/student/CV/${props.type}`}
                  href={`${authData.cv && authData.cv[props.type]}`}
                  className="text-[#2164E8] text-base font-normal"
                  target="_blank"
                  rel="noreferrer"
                >
                  View
                </a>
              </div>
            ) : (
              "No file uploaded yet"
            )}
          </div>
          <input type="file" style={{ display: "none" }} accept=".pdf" />
        </div>
        <div className="flex   col-span-2 flex-row self-center item-stretch">
          <div className="self-center">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.39375 6.12819C7.35988 5.94159 7.19656 5.80009 7.00019 5.80009C6.77928 5.80009 6.60019 5.97918 6.60019 6.20009V9.80182L6.60663 9.87372C6.6405 10.0603 6.80382 10.2018 7.00019 10.2018C7.2211 10.2018 7.40019 10.0227 7.40019 9.80182V6.20009L7.39375 6.12819ZM7.63916 4.40009C7.63916 4.06872 7.37053 3.80009 7.03916 3.80009C6.70779 3.80009 6.43916 4.06872 6.43916 4.40009C6.43916 4.73146 6.70779 5.00009 7.03916 5.00009C7.37053 5.00009 7.63916 4.73146 7.63916 4.40009ZM13.4001 7.0001C13.4001 3.46548 10.5347 0.600098 7.0001 0.600098C3.46548 0.600098 0.600098 3.46548 0.600098 7.0001C0.600098 10.5347 3.46548 13.4001 7.0001 13.4001C10.5347 13.4001 13.4001 10.5347 13.4001 7.0001ZM1.4001 7.0001C1.4001 3.9073 3.9073 1.4001 7.0001 1.4001C10.0929 1.4001 12.6001 3.9073 12.6001 7.0001C12.6001 10.0929 10.0929 12.6001 7.0001 12.6001C3.9073 12.6001 1.4001 10.0929 1.4001 7.0001Z"
                fill="#8D9096"
              />
            </svg>
          </div>
          <div className="text-[#8D9096] text-sm font-semibold ml-2">
            Upload {props.name} in pdf format
          </div>
        </div>
        <div className="flex self-center  justify-center  col-span-1">
          <form
            onSubmit={(e) => {
              e.preventDefault();
            }}
            ref={formRef}
          >
            <input
              type="file"
              id={props.type}
              ref={ref}
              accept=".pdf"
              hidden
              onChange={(e) => {
                submitForm(e.target.files[0]);
                e.target.value = null;
              }}
            />

            {authData?.cv_verified &&
            authData?.cv &&
            authData?.cv[props.type] ? (
              <p className="text-[#107C10]">Verified</p>
            ) : editDisabled && authData?.cv && authData?.cv[props.type] ? (
              <p className="text-[#E2B000]">Verification in Progress</p>
            ) : authData?.cv_verified || editDisabled ? (
              <div>-</div>
            ) : (
              <button className="box-border h-10 w-32 rounded" style={{backgroundColor:
              uploadState===false ? "#2164E8" : "#00A310"}}>
                <label
                  htmlFor={props.type}
                  className="text-white text-lg font-semibold w-32"
                  style={{
                    display: "inline-block",
                  }}
                >
                  {uploadState===false ? "Upload CV" : "Change CV"}
                </label>
              </button>
            )}
          </form>
        </div>
      </div>
    </>
  );
};
export default UploadCVItem;
