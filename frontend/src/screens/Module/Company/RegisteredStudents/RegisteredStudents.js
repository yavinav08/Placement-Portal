import React, { useEffect, useState } from "react";
import styles from "../../Coordinator/JobsList/JobsList.module.css";
import { useDispatch, useSelector } from "react-redux";
import Button from "./Button";
import CustomTable from "../../../../components/global/CustomTable/CustomTable";
import { downloadCVs, getRegisteredStudents } from "../../../../api";
import showToast, { showError } from "../../../../utils/showToast";
import { BACKEND_API } from "../../../../constant";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useMediaQuery } from "react-responsive";
import { uploadShortlistApi,uploadWaitlistApi,uploadResultApi } from "../../../../api";
// import Dropdown from 'react-dropdown';

const getJobID = () => {
  const url = window.location.href;
  const strs = url.split("/");
  return strs[strs.length-3];
};

export const downloadCV = (url, filename) => {
  fetch(url, {
    method: "GET",
  })
    .then((response) => response.blob())
    .then((blob) => {
      // Create blob link to download
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);

      // Append to html link element page
      document.body.appendChild(link);

      // Start download
      link.click();

      // Clean up and remove the link
      link.parentNode.removeChild(link);
    });
};
const RegisteredStudents = () => {
  const [data, setData] = useState([]);
  const id = getJobID();
  const navigate = useNavigate();
  const authData = useSelector((state) => state.authData.authData);

  const handleShortlistUpload = async (e) => {
    const file = e.target.files[0];
    let formData = new FormData();
    const id = getJobID();
    formData.append("file", file);
    
    try {
      const res = await uploadShortlistApi(id,formData);
      // console.log(res);
      showToast({
        type: "success",
        msg: "Data uploaded",
      });
      // window.location.reload();
    } catch (err) {
      showError(err);
    }
    e.target.value = null;

  }
  const handleResultUpload = async (e) => {
    const file = e.target.files[0];
    let formData = new FormData();
    const id = getJobID();
    formData.append("file", file);
    try {
      const res = await uploadResultApi(id,formData);
      // // console.log(res);
      showToast({
        type: "success",
        msg: "Data uploaded"
      });
      // window.location.reload();
    } catch (err) {
      showError(err);
    }
    e.target.value = null;

  }

  
  const handleWaitlistUpload = async (e) => {
    const file = e.target.files[0];
    let formData = new FormData();
    const id = getJobID();
    formData.append("file", file);
    try {
      const res = await uploadWaitlistApi(id,formData);
      // console.log(res);
      showToast({
        type: "success",
        msg: "Data uploaded",
      });
      // window.location.reload();
    } catch (err) {
      showError(err);
    }
    e.target.value = null;

  }

  const [uploadSelected, setUploadSelected] = useState('select');
  const [uploadDisabled, setUploadDisabled] = useState(true);
  const _onSelect = (e) => {
    setUploadSelected(e.target.value);
    if(uploadSelected==='select') setUploadDisabled(true);
    else setUploadDisabled(false);
  }
  const handleUploadClick = async (e) => {
    const file = e.target.files[0];
    // // console.log("Hello",file)
    let formData = new FormData();
    const id = getJobID();
    formData.append("file", file);
    // console.log("Hellll",uploadSelected)
    if(uploadSelected==='result') {
      try {
        // console.log(uploadSelected);
        const res = await uploadResultApi(id,formData);
        // // console.log(res);
        showToast({
          type: "success",
          msg: "Data uploaded"
        });
        // window.location.reload();
      } catch (err) {
        showError(err);
      }
      e.target.value = null;

    }
    else if(uploadSelected==='shortlist') {
      try {
        // console.log("jd");
        const res = await uploadShortlistApi(id,formData);
        // // console.log(res);
        showToast({
          type: "success",
          msg: "Data uploaded",
        });
        // window.location.reload();
      } catch (err) {
        showError(err);
      }
      e.target.value = null;
    }
    else {
      try {
        // console.log(uploadSelected);
        const res = await uploadWaitlistApi(id,formData);
        // // console.log(res);
        showToast({
          type: "success",
          msg: "Data uploaded",
        });
        // window.location.reload();
      } catch (err) {
        showError(err);
      }
      e.target.value = null;
    }
  }

  useEffect(() => {
    if(uploadSelected!='select') setUploadDisabled(false);
    // console.log(uploadDisabled)
    getRegisteredStudents(id)
      .then((res) => {
        const dataa = res.data.data.map((row, index) => {
          return {
            ...row,
            index: index + 1,
          };
        });
        // // console.log(dataa);
        setData(dataa);
      })
      .catch((e) => {
        showError(e);
      });

  }, [uploadSelected]);
  const columns = [
    {
      Header: "ID",
      accessor: "index",
      disableFilters: true,
    },
    {
      Header: "Name of student",
      accessor: "student.name",
    },
    {
      Header: "IITG Webmail",
      accessor: "student.email",
    },
    {
      Header: "Roll No.",
      accessor: "student.roll_number",
    },
    {
      Header: "Programme",
      accessor: "student.major.programme",
    },
    {
      Header: "Discipline",
      accessor: "student.major.discipline",
    },
    {
      Header: "Student Details",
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
      Header: "Download CV",
      accessor: "button",
      Cell: ({ row }) => {
        // // console.log("roww", row);
        return (
          <Button
            text="CV"
            svg="download"
            btn="white"
            onClick={(e) => {
              e.preventDefault();
              downloadCV(
                row.original.student?.cv[row.original.type],
                `${
                  row.original.student.roll_number +
                  "_" +
                  row.original.student.name
                }.pdf`
              );
            }}
          />
        );
      },
      disableFilters: true,
    },
  ];
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <div className="mt-9 ml-6 mr-6">
      <Helmet>
        <title>Registered Students | Placement Portal</title>
        {isPortrait && <meta name="viewport" content="width=900" />}
      </Helmet>
      <div className={`${styles.heading} py-2 px-4`}>Registered Students</div>
      <CustomTable
        column_header={columns}
        childComponent={
          <div
            className={`flex gap-4 flex-wrap ${data?.length ? "" : "hidden"}`}
          >
            {authData?.role === "coordinator" &&
            <div className="flex flex-row">
              <div className="flex flex-row items-center justify-center rounded border border-slate-500 ">
                <select 
                onChange={_onSelect} 
                value={uploadSelected} 
                className="cursor-pointer p-1 outline-none text-sm">
                  <option value="select" disabled className="p-2 text-sm">Please Select</option>
                  <option value="result" className="p-2 text-sm">Result</option>
                  <option value="shortlist" className="p-2 text-sm">Shortlist</option>
                  <option value="waitlist" className="p-2 text-sm">Waitlist</option>
                </select>
                <div>
                <input
                  type="file"
                  name="file"
                  accept=".csv"
                  disabled={uploadDisabled}
                  onChange={handleUploadClick}
                  id="file-upload"
                  hidden
                />
                <label
                  htmlFor="file-upload"
                  className={`inline-flex items-center gap-4 border-l border-slate-500 p-2 ${uploadDisabled? "" : "hover:bg-slate-700 hover:text-white  cursor-pointer"}`}
                  
                >
                {/* <button 
                className="inline-flex items-center p-2 rounded border border-slate-500 cursor-pointer hover:bg-slate-700 hover:text-white" id="file-upload"
                
                // disabled={uploadDisabled}
                > */}
                  <svg
                    width="13"
                    height="16"
                    viewBox="0 0 13 16"
                    className="fill-current"
                  >
                    <path
                      d="M1.5 0C1.08579 0 0.75 0.335786 0.75 0.75C0.75 1.16421 1.08579 1.5 1.5 1.5H12C12.4142 1.5 12.75 1.16421 12.75 0.75C12.75 0.335786 12.4142 0 12 0H1.5ZM7.49626 15.3493C7.4466 15.7154 7.13281 15.9976 6.75311 15.9976C6.3389 15.9976 6.00311 15.6618 6.00311 15.2476L6.00249 5.05856L3.02995 8.02601L2.94578 8.09856C2.65202 8.31621 2.23537 8.29171 1.96929 8.02525C1.67661 7.73215 1.67695 7.25728 1.97005 6.96459L6.25962 2.67989C6.33377 2.61512 6.42089 2.56485 6.5169 2.53385L6.59777 2.51072C6.64749 2.50019 6.69837 2.4947 6.74849 2.4947L6.80855 2.49661L6.87781 2.50451L6.99828 2.53462L7.08947 2.57254L7.12589 2.59371L7.21685 2.6523L7.28752 2.71481L11.5303 6.96546L11.6029 7.04964C11.8205 7.34345 11.7959 7.7601 11.5294 8.02612L11.4452 8.09866C11.1514 8.31624 10.7347 8.29165 10.4687 8.02514L7.50249 5.05456L7.50311 15.2476L7.49626 15.3493Z"
                    />
                  </svg>
                {/* </button> */}
                </label>
                </div>
                {/* <Button svg={true} onClick={handleDownloadClick} /> */}
              </div>
              {/* <div>
                <input
                  type="file"
                  name="file"
                  accept=".csv"
                  onChange={handleResultUpload}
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

                  <span>Upload Result</span>
                </label>
              </div>
              <div>
                <input
                  type="file"
                  name="file"
                  accept=".csv"
                  onChange={handleShortlistUpload}
                  id="shortlist-upload"
                  hidden
                />
                <label
                  htmlFor="shortlist-upload"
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

                  <span>Upload Shortlist</span>
                </label>
              </div>

              <div>
                <input
                  type="file"
                  name="file"
                  accept=".csv"
                  onChange={handleWaitlistUpload}
                  id="waitlist-upload"
                  hidden
                />
                <label
                  htmlFor="waitlist-upload"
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

                  <span>Upload Waitlist</span>
                </label>
              </div> */}
            </div>}

        

            <Button
              text="Download Details"
              svg="download"
              btn="blue"
              onClick={() => {
                navigate("download");
              }}
            />

            <Button
              text="Download All CV"
              svg="download"
              btn="blue"
              onClick={() => {
                showToast({
                  msg: "CVs zip may take a few mins.Please continue using portal, till we are compling the student resumes.",
                  type: "loading",
                  duration: 5000,
                });
                window.open(`${BACKEND_API}/job/downloadJobCVs/${id}`);
              }}
            />
          </div>
        }
        table_data={data}
      />
    </div>
  );
};

export default RegisteredStudents;
