import CustomTable from "../../../../components/global/CustomTable/CustomTable";
import {
  BACKEND_API,
  downloadCVs,
  downloadJobs,
  getAllJobs,
  getAllSlots,
  getJobDaywise,
} from "../../../../api";
import showToast, { showError } from "../../../../utils/showToast";
import React, { useEffect, useState } from "react";
import Button from "./Button";
import moment from "moment";
import Dropdown from 'react-dropdown';
import { Link, useNavigate } from "react-router-dom";
import NA from "../../../../components/global/NA";
import { Helmet } from "react-helmet";
import { useMediaQuery } from "react-responsive";
import {axios} from "axios"

const JobsList = (props) => {
  const [approveData, setApproveData] = useState([]);
  const [unapprovedData, setUnapproveData] = useState([]);
  const [incompleteData, setIncompleteData] = useState([]);
   const [options, setOptions] = useState([{ value: 'All', label: 'All'}]);
  const defaultOption=options[0];
  const navigate = useNavigate();
  useEffect(() => {
    getAllJobs()
      .then((res) => {
        const data = res.data.data.map((row, index) => {
          return {
            ...row,
            index: index + 1,
            details: index,
            job_designation: row["job_designation"] || "-",
          };
        });
        let data1 = [];
        let data2 = [];
        let data3 = [];
        for (var i = 0; i < data.length; i++) {
          if (data[i].status === "Approved") {
            data1 = [...data1, data[i]];
          } else if (data[i].status === "Complete") {
            data2 = [...data2, data[i]];
          } else {
            data3 = [...data3, data[i]];
          }
        }
        setApproveData(data1);
        setUnapproveData(data2);
        setIncompleteData(data3);
      })
      .catch((e) => {
        showError(e);
        return;
      });
      getAllSlots().then((res)=>{
        const fetchedSlots = res.data.data;
        fetchedSlots.forEach((slot) => {
              options.push({ value: slot._id, label: slot.name });
        });
      }).catch((e)=>{
        // console.log(e);
      })
  }, []);
  const _onSelect=(option)=>{
      if(option.value!="All"){
          getJobDaywise(option.value)
            .then((res) => {
              // console.log(res.data.jafs);
        const data = res.data.jafs.map((row, index) => {
          return {
            ...row,
            index: index + 1,
            details: index,
          };
        });
        // console.log(data);
        setApproveData(data);
      })
      .catch((e) => {
        showError(e);
      });
      }else{
        getAllJobs()
      .then((res) => {
        const data = res.data.data.map((row, index) => {
          return {
            ...row,
            index: index + 1,
            details: index,
            job_designation: row["job_designation"] || "-",
          };
        });
        let data1 = [];
        let data2 = [];
        let data3 = [];
        for (var i = 0; i < data.length; i++) {
          if (data[i].status === "Approved") {
            data1 = [...data1, data[i]];
          } else if (data[i].status === "Complete") {
            data2 = [...data2, data[i]];
          } else {
            data3 = [...data3, data[i]];
          }
        }
        setApproveData(data1);
        setUnapproveData(data2);
        setIncompleteData(data3);
      })
      .catch((e) => {
        showError(e);
        return;
      });
      }
  }
  const columns = [
    {
      Header: "ID",
      accessor: "index",
      disableFilters: true,
    },
    {
      Header: "Name of Company",
      accessor: "company.company_name",
    },
    {
      Header: "Profile",
      accessor: "job_designation",
    },
    {
      Header: "Created At",
      accessor: "createdAt",
      Cell: ({ value }) => {
        return <p className="mx-2">{moment.utc(value).format("DD/MM/YYYY")}</p>;
      },
    },
    {
      Header: "Deadline",
      accessor: "application_deadline",
      Cell: ({ value }) => {
        return value ? (
          <p className="mx-2">
            {moment
              .utc(value)
              .add({ hours: 5, minutes: 30 })
              .format("DD/MM/YYYY h:mm a")}
          </p>
        ) : (
          <NA />
        );
      },
    },
    {
      Header: "View Job Details",
      accessor: "details",
      Cell: ({ row }) => {
        return (
          <Link
            to={`../view/${row.original._id}/details`}
            className="text-blue-500 cursor-pointer hover:underline mx-2"
          >
            {" "}
            Details{" "}
          </Link>
        );
      },
      disableFilters: true,
    },
    {
      Header: "Student Details",
      accessor: "_id",
      Cell: ({ value }) => {
        return (
          <Link
            to={`../${value}/registered_students/`}
            className="flex gap-2 items-center justify-center no-underline text-blue-500 cursor-pointer  py-2 px-4 object-contain block fit-content border  border-[#2B88D8]"
            style={{
              width: "max-content",
            }}
          >
            <p>Registered Students </p>
            {/* <p>
              <svg
                width="14"
                height="8"
                viewBox="0 0 16 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.846 0.473507L10.9038 0.404259C11.0774 0.230693 11.3468 0.211408 11.5417 0.346404L11.6109 0.404259L15.8824 4.67833L15.9112 4.71579L15.9533 4.78916L15.9762 4.84755L15.9889 4.89521L16 5.00045L15.9921 5.08925L15.9695 5.17287L15.9458 5.2271L15.9207 5.27081L15.8836 5.32122L15.8536 5.35401L11.6109 9.59665C11.4157 9.79191 11.0991 9.79191 10.9038 9.59665C10.7302 9.42308 10.711 9.15366 10.846 8.95879L10.9038 8.88954L14.292 5.49981L0.5 5.50045C0.25454 5.50045 0.0503916 5.32358 0.00805569 5.09033L0 5.00045C0 4.75499 0.176875 4.55084 0.410124 4.50851L0.5 4.50045L14.292 4.49981L10.9038 1.11137C10.7302 0.9378 10.711 0.668375 10.846 0.473507L10.9038 0.404259L10.846 0.473507Z"
                  fill="#2B88D8"
                />
              </svg>
            </p> */}
          </Link>
        );
      },
      disableFilters: true,
    },
  ];
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <div>
      <Helmet>
        <title>Job Applications | Placement Portal</title>
        {isPortrait && <meta name="viewport" content="width=900" />}
      </Helmet>
      {props.approved && (
        <CustomTable
          column_header={columns}
          table_data={approveData}
          childComponent={
            <div className="flex gap-4 items-center">
             <Dropdown onChange={_onSelect} className="p-4 bg-white w-36" options={options} value={defaultOption}  placeholder="All"/>
            <div className={approveData.length === 0 ? "hidden" : ""}>
               
              <Button
                text="Download All Jobs"
                svg={true}
                onClick={() => downloadJobs()}
              
              />
            </div>
            </div>
          }
        />
      )}
      {!props.approved && props.complete && (
        <CustomTable
          column_header={columns}
          table_data={unapprovedData}
          childComponent={
            <div className={approveData.length === 0 ? "hidden" : ""}>
              <Button
                text="Download All Jobs"
                svg={true}
                onClick={() => downloadJobs()}
              />
            </div>
          }
        />
      )}
      {!props.approved && !props.complete && (
        <CustomTable
          column_header={columns}
          table_data={incompleteData}
          childComponent={
            <div className={approveData.length === 0 ? "hidden" : ""}>
              <Button
                text="Download All Jobs"
                svg={true}
                onClick={() => downloadJobs()}
              />
            </div>
          }
        />
      )}
    </div>
  );
};

export default JobsList;
