import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import CustomTable from "../../../../components/global/CustomTable/CustomTable";
import { format } from "date-fns";
import {
  BACKEND_API,
  getAllPlacedStudents,
  downloadAllPlacedStudentsData,
  downloadAllUnplacedStudentsData,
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

import { setAuthdata } from "../../../../redux/slices/authSlice";


const PlacedInternData = () => {
  const authData = useSelector((state) => state.authData.authData);
  const dispatch = useDispatch();
  const [allPlacedStudents, setAllPlacedStudents] = useState([]);
  const [skipPageReset, setSkipPageReset] = React.useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [deadlineNew, setDeadlineNew] = useState();
  const deadlineref = useRef();
  let duplicate = {};
  const downloadSelectedData = async () =>{
    showToast({
      msg: "Data Downloading",
      type: "loading"
    })
    try{
    downloadAllPlacedStudentsData().then((res) =>{
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(new Blob([res.data]));
      link.setAttribute("download", "placed_student_data.xlsx");
      document.body.appendChild(link);
      link.click();
      showToast({
        msg: "Data downloaded successfully",
        type: "success",
      });
    }

    )}catch (err) {
      showError(err);
    }

  }
  const downloadUnSelectedData = async () =>{
    showToast({
      msg: "Data Downloading",
      type: "loading"
    })
    try{
    downloadAllUnplacedStudentsData().then((res) =>{
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(new Blob([res.data]));
      link.setAttribute("download", "unplaced_student_data.xlsx");
      document.body.appendChild(link);
      link.click();
      showToast({
        msg: "Data downloaded successfully",
        type: "success",
      });
    }

    )}catch (err) {
      showError(err);
    }

  }
  useEffect(() => {
    getAllPlacedStudents().then((res) => {
      const data = res.data.data.map((row, index) => {
        return {
          ...row,
          index: index + 1,
          row_num: index,
          roll_number: row.roll_number ? row.roll_number : <NA />,
          discipline: row.major?.discipline ? row.major.discipline : <NA />,
          programme: row.major?.programme ? row.major.programme : <NA />,
          placed_company: row.job_placed? row.job_placed.company.company_name :null,
          job_designation: row.job_placed? row.job_placed.job_designation :null,
          place_of_posting: row.job_placed? row.job_placed.place_of_posting :null,
          date_of_joining: row.job_placed? row.job_placed.date_of_joining :null,
          spot_slot : row.job_placed? row.job_placed.spot_slot.name :null,
        };
      });
      // console.log("Hello",data);
      setAllPlacedStudents(data);
    });
  }, []);

  const COLUMNS = [
    {
      Header: "ID",
      accessor: "index",
      disableFilters: true,
      disableSortBy: true,
      Cell: ({ value }) => <p className="my-2">{value}</p>,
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
      Header: "Gender",
      accessor: "gender",
    },
    {
      Header: "Discipline",
      accessor: "discipline",
    },
    {
      Header: "Slot/Spot",
      accessor: "spot_slot",
  },
    {
        Header: "Placed Company",
        accessor: "placed_company",
    },
    {
        Header: "Job Designation",
        accessor: "job_designation",
    },
    {
        Header: "CTC (INR)",
        accessor: "ctc",
    },
    {
      Header: "Place of Posting",
      accessor: "place_of_posting",
    },
    {
      Header: "Date of Joining",
      accessor: "date_of_joining",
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
    
  ];
  const TopBarContent = () => {
    return (
      <div className="flex justify-start items-center gap-2">
        <Button text="Download Unplaced Student Data" svg={true} onClick={downloadUnSelectedData}/>
       
          <Button text="Download Placed Student Data" svg={true} onClick={downloadSelectedData}/>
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
          Master Data
        </h1>
      </div>
      <CustomTable
        column_header={COLUMNS}
        table_data={allPlacedStudents}
        sortableColumns={true}
        childComponent={<TopBarContent />}
        skipPageReset={skipPageReset}
      />
    </div>
  );
};
export default PlacedInternData;
