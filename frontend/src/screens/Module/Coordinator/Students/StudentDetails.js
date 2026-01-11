import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import CustomTable from "../../../../components/global/CustomTable/CustomTable";
import { format } from "date-fns";
import {
  BACKEND_API,
  getAllStudents,
  uploadStudentDataApi,
  downloadPreferenceList,
} from "../../../../api";
import { Link } from "react-router-dom";
import NA from "../../../../components/global/NA";
import Button from "../JobsList/Button";
import axios from "axios";
import showToast, { showError } from "../../../../utils/showToast";
import { useMediaQuery } from "react-responsive";
import { Helmet } from "react-helmet";
import { useRef } from "react";
import InputField from "../../../../components/global/input/CustomInput";
import CvVerifyModal from "./CvVerifyModal.js";

import { setAuthdata } from "../../../../redux/slices/authSlice";

const VerifyCV = (row) => {
  const [verify, setVerify] = useState(row.row.original.cv_verified);
  const [openModal, setOpenModal] = useState(false);
  const handleclick = () => {
    const postData = { cv_verified: true, registration_complete: true };
    axios
      .put(
        `${BACKEND_API}/student/admin/profile/${row.row.original._id}`,
        postData,
        {
          withCredentials: true,
        }
      )
      .then((response) => {
        const data = response.data;
        if (data.success) {
          setVerify(true);
          showToast({
            msg: "Verified successfully!",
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
  return (
    <div className="my-2">
      {verify && <div className="text-green-600"> Verified </div>}
      {!verify && (
        <Button
          text="Verify"
          // onClick={handleclick}
          onClick={() => {
            setOpenModal(!openModal);
          }}
        />
      )}
      <CvVerifyModal
        setOpenModal={setOpenModal}
        openModal={openModal}
        title={"Verify Cv"}
        handleclick={handleclick}
        question={"Are you sure you want to verify the cv ?"}
        yesButtontext={"Verify"}
        noButtontext={"Don't Verify"}
      />
    </div>
  );
};

const StudentDetails = () => {
  const authData = useSelector((state) => state.authData.authData);
  const dispatch = useDispatch();
  const [allStudents, setAllStudents] = useState([]);
  const [skipPageReset, setSkipPageReset] = React.useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [deadlineNew, setDeadlineNew] = useState();
  const deadlineref = useRef();

  const handleStopCV = async () => {
    try {
      await axios.put(
        `${BACKEND_API}/student/admin/deadline/update`,
        { accept_resume: false },
        { withCredentials: true }
      );
      dispatch(
        setAuthdata({
          ...authData,
          deadlines: { ...authData.deadlines, accept_resume: false },
        })
      );
      showToast({
        type: "success",
        msg: "CV collection stopped",
      });
    } catch (err) {
      showError(err);
    }
  };
  const deadlineChange = (val) => {
    setDeadlineNew(val);
  };
  const handleStartCV = async () => {
    try {
      await axios.put(
        `${BACKEND_API}/student/admin/deadline/update`,
        { accept_resume: true },
        { withCredentials: true }
      );
      dispatch(
        setAuthdata({
          ...authData,
          deadlines: { ...authData.deadlines, accept_resume: true },
        })
      );
      showToast({
        type: "success",
        msg: "CV collection Opened",
      });
    } catch (err) {
      showError(err);
    }
  };
  const handleSetDeadline = async () => {
    try {
      const res = await axios.put(
        `${BACKEND_API}/student/admin/deadline/update`,
        { resume_deadline: deadlineNew },
        { withCredentials: true }
      );
      setOpenModal(!openModal);
      showToast({
        type: "success",
        msg: "CV collection Deadline Set",
      });
      dispatch(
        setAuthdata({
          ...authData,
          deadlines: { ...authData.deadlines, ...res.data.data },
        })
      );
    } catch (err) {
      showError(err);
    }
  };

  const toggleModal = () => {
    setOpenModal(!openModal);
  };

  if (openModal) {
    document.body.classList.add("active-modal");
  } else {
    document.body.classList.remove("active-modal");
  }

  const uploadStudentData = async (e) => {
    const file = e.target.files[0];
    let formData = new FormData();
    formData.append("file", file);
    try {
      const res = await uploadStudentDataApi(formData);
      showToast({
        type: "success",
        msg: "Data uploaded",
      });
      window.location.reload();
    } catch (err) {
      showError(err);
    }
    e.target.value = null;
  };

  let duplicate = {};
  useEffect(() => {
    getAllStudents().then((res) => {
      const data = res.data.data.map((row, index) => {
        return {
          ...row,
          index: index + 1,
          row_num: index,
          roll_number: row.roll_number ? row.roll_number : <NA />,
          discipline: row.major?.discipline ? row.major.discipline : <NA />,
          programme: row.major?.programme ? row.major.programme : <NA />,
          drive_Link: row.cv?.drive_Link ? row.cv.drive_Link :null,
          category: row.category ? row.category : <NA />,
        };
      });
      setAllStudents(data);
    });
  }, []);

  const verifyAction = (rowIndex, columnId, value) => {
    // We also turn on the flag to not reset the page
    setSkipPageReset(true);
    setAllStudents((old) =>
      old.map((row, index) => {
        if (index === rowIndex) {
          return {
            ...old[rowIndex],
            [columnId]: value,
          };
        }
        return row;
      })
    );
  };

  const COLUMNS = [
    {
      Header: "ID",
      accessor: "index",
      disableFilters: true,
      disableSortBy: true,
    },
    {
      Header: "Name of Student",
      accessor: "name",
    },
    {
      Header: "IITG Webmail",
      accessor: "email",
    },
    {
      Header: "Roll Number",
      accessor: "roll_number",
    },
    {
      Header: "Programme",
      accessor: "programme",
    },
    {
      Header: "Discipline",
      accessor: "discipline",
    },
    {
      Header: "CV",
      accessor: "cv",
      Cell: ({ value, row }) => {
        return (
          <div>
            {value ? (
              <div>
                {value.tech ? (
                  <button
                    className="border-2 border-blue-600 rounded-md p-1 m-1 text-blue-600 hover:bg-blue-600 hover:text-white"
                    onClick={(e) => {
                      e.preventDefault();
                      window.open(`${row.original.cv.tech}`);
                    }}
                  >
                    CV 1
                  </button>
                ) : (
                  <></>
                )}
                {value.non_tech ? (
                  <button
                    className="border-2 border-blue-600 rounded-md p-1 m-1 text-blue-600  hover:bg-blue-600 hover:text-white"
                    onClick={(e) => {
                      // console.log("rrr", row);
                      e.preventDefault();
                      window.open(`${row.original.cv.non_tech}`);
                    }}
                  >
                    CV 2
                  </button>
                ) : (
                  <></>
                )}
                {value.core ? (
                  <button
                    className="border-2 border-blue-600 rounded-md p-1 m-1 text-blue-600  hover:bg-blue-600 hover:text-white"
                    onClick={(e) => {
                      e.preventDefault();
                      window.open(`${row.original.cv.core}`);
                    }}
                  >
                    CV 3
                  </button>
                ) : (
                  <></>
                )}
              </div>
            ) : (
              <div>No CV</div>
            )}
          </div>
        );
      },
      disableSortBy: true,
      disableFilters: true,
    },
    {
      Header: "View Details",
      accessor: "_id",
      Cell: ({ value }) => (
        <Link
          to={`${value}/details`}
          className="text-blue-500 cursor-pointer hover:underline"
        >
          Details
        </Link>
      ),
      disableSortBy: true,
      disableFilters: true,
    },
    {
      Header: "Drive Link",
      accessor: "drive_Link",
      Cell: ({ value }) => {
        // console.log("value", value);


      const isRelativeURL = value && !value.startsWith("http://") && !value.startsWith("https://");

      return value ? (
      isRelativeURL ? (
      <a
      href={`http://${value}`}
      className="text-blue-500 cursor-pointer hover:underline"
      target="_blank"
      rel="noopener noreferrer"
    >
      Link
    </a>
  ) : (
    <a
      href={value}
      className="text-blue-500 cursor-pointer hover:underline"
      target="_blank"
      rel="noopener noreferrer"
    >
      Link
    </a>
  )
) : (
  <span>NA</span>
); 
      },
      disableSortBy: true,
    },
    {
      Header: "Verification",
      accessor: "verified",
      Cell: ({ row }) => {
        return <VerifyCV row={row} />;
      },
      disableSortBy: true,
    },
  ];
  const TopBarContent = () => {
    return (
      <div className="flex justify-start items-center gap-2">
        <a href={`${BACKEND_API}/student/admin/list/download`} >
        {/* <button
          className="mr-2 text-white rounded-md p-1 bg-blue-600"
          styles={{ "fontFamily": "Lato", "fontWeight": "600","fontSize": "14px" , lineHeight: "20px"}}
        >
          Download Preferences
        </button> */}
        <Button text="Download Preferences" svg={true} />
        </a>
        <button
          className="mr-2 border-2 border-blue-700 text-blue-700 rounded-md p-1 hover:bg-blue-700 hover:text-white"
          onClick={() => setOpenModal(true)}
        >
          Set CV Deadline
        </button>
        {openModal && (
          <div className="modal">
            <div className="overlay">
              <div className="modal-content">
                <div className="modal-content_header">
                  <h2 className="text-lg">Set Application Deadline</h2>

                  <button className="close_modal" onClick={toggleModal}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 15 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M14.1016 1.60156L8.20312 7.5L14.1016 13.3984L13.3984 14.1016L7.5 8.20312L1.60156 14.1016L0.898438 13.3984L6.79688 7.5L0.898438 1.60156L1.60156 0.898438L7.5 6.79688L13.3984 0.898438L14.1016 1.60156Z"
                        fill="#1B212D"
                      />
                    </svg>
                  </button>
                </div>
                <div className="modal-content_cotents py-4 flex gap-6 items-center">
                  <InputField
                    value={deadlineNew}
                    type={"date"}
                    label={""}
                    placeholder={""}
                    onChange={deadlineChange}
                  />
                  <Button text="Save" onClick={handleSetDeadline} />
                </div>
              </div>
            </div>
          </div>
        )}
        {authData?.deadlines?.resume_deadline ? (
          <div>
            {authData?.deadlines?.accept_resume ? (
              <button
                className="mr-2 border-2 border-red-700 text-red-700 rounded-md py-1 px-2 hover:bg-red-700 hover:text-white"
                onClick={handleStopCV}
              >
                Stop CV Collection
              </button>
            ) : (
              <button
                className="mr-2 border-2 border-green-600 text-green-600 rounded-md py-1 px-2 hover:bg-green-600 hover:text-white"
                onClick={handleStartCV}
              >
                Start CV Collection
              </button>
            )}
          </div>
        ) : (
          <></>
        )}
        <Link to="/coordinator/students/download">
          <Button text="Download" svg={true} />
        </Link>
        <div>
          <input
            type="file"
            name="file"
            accept=".csv"
            onChange={uploadStudentData}
            id="file-upload"
            hidden
          />
          <label
            htmlFor="file-upload"
            className={
              "inline-flex items-center px-4 pl-5 py-[3px] gap-4 rounded border border-slate-500 cursor-pointer hover:bg-slate-700 hover:text-white"
            }
          >
            <svg
              width="13"
              height="16"
              viewBox="0 0 13 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.5 0C1.08579 0 0.75 0.335786 0.75 0.75C0.75 1.16421 1.08579 1.5 1.5 1.5H12C12.4142 1.5 12.75 1.16421 12.75 0.75C12.75 0.335786 12.4142 0 12 0H1.5ZM7.49626 15.3493C7.4466 15.7154 7.13281 15.9976 6.75311 15.9976C6.3389 15.9976 6.00311 15.6618 6.00311 15.2476L6.00249 5.05856L3.02995 8.02601L2.94578 8.09856C2.65202 8.31621 2.23537 8.29171 1.96929 8.02525C1.67661 7.73215 1.67695 7.25728 1.97005 6.96459L6.25962 2.67989C6.33377 2.61512 6.42089 2.56485 6.5169 2.53385L6.59777 2.51072C6.64749 2.50019 6.69837 2.4947 6.74849 2.4947L6.80855 2.49661L6.87781 2.50451L6.99828 2.53462L7.08947 2.57254L7.12589 2.59371L7.21685 2.6523L7.28752 2.71481L11.5303 6.96546L11.6029 7.04964C11.8205 7.34345 11.7959 7.7601 11.5294 8.02612L11.4452 8.09866C11.1514 8.31624 10.7347 8.29165 10.4687 8.02514L7.50249 5.05456L7.50311 15.2476L7.49626 15.3493Z"
                fill="#212121"
              />
            </svg>

            <span>Upload</span>
          </label>
        </div>
      </div>
    );
  };

  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });

  return (
    <div className="p-6 py-8">
      <Helmet>
        <title>Student Details | Placement Portal</title>
        {isPortrait && <meta name="viewport" content="width=900" />}
      </Helmet>
      <div
        className="p-2 px-4 bg-white"
        style={{
          borderBottom: "1px solid #E8E9EA",
          fontFamily: "Lato",
          fontStyle: "normal",
          fontWeight: "600",
          fontSize: "32px",
          lineHeight: "40px",
          boxShadow:
            "0px 0.3px 0.9px rgba(27, 33, 45, 0.1), 0px 1.6px 3.6px rgba(27, 33, 45, 0.13)",
        }}
      >
        <h1
          className="text-[28px] font-[600]"
          style={{
            fontFamily: "Lato",
            fontStyle: "normal",
            fontWeight: "600",
            fontSize: "32px",
            lineHeight: "40px",
          }}
        >
          Students
        </h1>
      </div>
      <CustomTable
        column_header={COLUMNS}
        table_data={allStudents}
        sortableColumns={true}
        childComponent={<TopBarContent />}
        actions={{
          verifyAction: verifyAction,
        }}
        skipPageReset={skipPageReset}
      />
    </div>
  );
};
export default StudentDetails;
