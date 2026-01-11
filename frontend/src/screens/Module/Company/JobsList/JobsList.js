import CustomTable from "../../../../components/global/CustomTable/CustomTable";
import { getJobsFromCompany } from "../../../../api";
import showToast, { showError } from "../../../../utils/showToast";
import React, { useEffect, useState } from "react";
import Button from "./Button";
import moment, { localeData } from "moment";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setJAF } from "../../../../redux/slices/jafData/jafSlice.js";

import NA from "../../../../components/global/NA";

const Approve = (props) => {
  return (
    <div>
      {props.value == "Approved" && (
        <div className="text-green-600">{props.value}</div>
      )}
      {props.value == "Incomplete" && (
        <div className="text-red-500">{props.value}</div>
      )}
      {props.value == "Complete" && (
        <div className="text-yellow-500">Unapproved</div>
      )}
    </div>
  );
};

const Date = (props) => {
  return (
    <div>
      {props.row.original.status === "Incomplete" ? (
        <NA></NA>
      ) : (
        props.row.original.application_deadline
      )}
    </div>
  );
};

const CellButton = (props) => {
  const navigate = useNavigate();
  return (
    <div>
      {props.row.original.status == "Approved" && (
        <Button
          text="Registered Students"
          btn="register"
          onClick={() => {
            navigate(`${props.row.original._id}/registered_students/`);
          }}
        />
      )}

      {props.row.original.status == "Complete" && (
        <Button text="Registered Students" btn="disabled" />
      )}

      {props.row.original.status == "Incomplete" && (
        <Button
          text="Complete Form"
          btn="blue"
          svg="arrow"
          onClick={() => {
            navigate(`/company/jobform/edit/${props.row.original._id}/details`);
          }}
        />
      )}
    </div>
  );
};

const JAF = (props) => {
  // console.log(props.row);
  return (
    <div>
      {props.row.original.status == "Incomplete" && <NA />}
      {props.row.original.status == "Approved" && (
        <div>
          {" "}
          <Link
            to={`/company/jobform/view/${props.row.original._id}/details`}
            className="hover:underline cursor-pointer text-sky-600"
          >
            Details
          </Link>{" "}
          | <a>Edit</a>{" "}
        </div>
      )}

      {props.row.original.status == "Complete" && (
        <div className="text-sky-600">
          {" "}
          <Link
            to={`/company/jobform/view/${props.row.original._id}/details`}
            className="hover:underline cursor-pointer"
          >
            Details
          </Link>{" "}
          |{" "}
          <Link
            className="hover:underline cursor-pointer"
            to={`/company/jobform/edit/${props.row.original._id}/details`}
          >
            Edit
          </Link>{" "}
        </div>
      )}
    </div>
  );
};

const JobsList = (props) => {
  const authData = useSelector((state) => state.authData.authData);
  const [data, setData] = useState([]);
  const [incompleteData, setIncompleteData] = useState([]);
  const [unapprovedData, setUnapproveData] = useState([]);
  const dispatch = useDispatch();

  const navigate = useNavigate();
  useEffect(() => {
    getJobsFromCompany(authData._id)
      .then((res) => {
        const dataa = res.data.data.map((row, index) => {
          return {
            ...row,
            index: index + 1,
            application_deadline: moment
              .utc(row.application_deadline)
              .format("DD/MM/YYYY"),
            button: row.status,
            jaf_details: row.status,
            job_designation: row?.job_designation || "-",
          };
        });
        let data1 = [];
        let data2 = [];
        for (var i = 0; i < dataa.length; i++) {
          if (dataa[i].status == "Incomplete") {
            data1 = [...data1, dataa[i]];
          } else if (dataa[i].status == "Complete") {
            data2 = [...data2, dataa[i]];
          }
        }
        // console.log(data1);
        console.log("data", dataa);
        setData(dataa);
        setUnapproveData(data2);
        setIncompleteData(data1);
      })
      .catch((e) => {
        showError(e);
      });
  }, []);
  const columns = [
    {
      Header: "ID",
      accessor: "index",
      disableFilters: true,
    },
    {
      Header: "Designation (Profile)",
      accessor: "job_designation",
    },
    {
      Header: "Created At",
      accessor: "createdAt",
      Cell: ({ value }) => {
        return <p>{moment.utc(value).format("DD/MM/YYYY")}</p>;
      },
    },
    {
      Header: "Deadline",
      accessor: "application_deadline",
      Cell: ({ row }) => {
        return <Date row={row} />;
      },
    },
    {
      Header: "Status",
      accessor: "status",
      Cell: ({ value }) => {
        return <Approve value={value} />;
      },
    },
    {
      Header: "JAF Details",
      accessor: "jaf_details",
      Cell: ({ row }) => {
        return <JAF row={row} />;
      },
    },
    {
      Header: "View | Edit",
      accessor: "button",
      Cell: ({ row }) => {
        return <CellButton row={row} />;
      },
      disableFilters: true,
    },
  ];
  return (
    <div>
      {props.approved && (
        <CustomTable
          column_header={columns}
          table_data={data}
          childComponent={
            <Button
              text="New JAF"
              svg="plus"
              btn="blue"
              onClick={() => {
                dispatch(setJAF(null));
                navigate("/company/jobform/details");
              }}
            />
          }
        />
      )}
      {props.approved && data.length == 0 && (
        <div
          style={{
            fontFamily: "Lato",
            fontStyle: "normal",
            fontWeight: 600,
            fontSize: "14px",
            lineHeight: "20px",
            color: "#000000",
          }}
          className="px-4"
        >
          <div className="mb-4">
            You have no filled JAFs! Fill a JAF to make a Job designation
          </div>
          <Button
            text="New JAF"
            svg="plus"
            btn="blue"
            onClick={() => {
              dispatch(setJAF(null));
              navigate("/company/jobform/details");
            }}
          />
        </div>
      )}
      {!props.approved && props.complete && (
        <CustomTable
          column_header={columns}
          table_data={unapprovedData}
          childComponent={
            <Button
              text="New JAF"
              svg="plus"
              btn="blue"
              onClick={() => {
                dispatch(setJAF(null));
                navigate("/company/jobform/details");
              }}
            />
          }
        />
      )}

      {!props.approved && props.complete && (
        // && data.length >0
        <div
          style={{
            fontFamily: "Lato",
            fontStyle: "normal",
            fontWeight: 600,
            fontSize: "14px",
            lineHeight: "20px",
            color: "#000000",
          }}
          className="px-4"
        >
          Is the status not updated?{" "}
          <Link to="/company/help" className="text-[#2164E8]">
            Contact us
          </Link>
        </div>
      )}
      {!props.approved && !props.complete && (
        <CustomTable
          column_header={columns}
          table_data={incompleteData}
          childComponent={
            <Button
              text="New JAF"
              svg="plus"
              btn="blue"
              onClick={() => {
                dispatch(setJAF(null));
                navigate("/company/jobform/details");
              }}
            />
          }
        />
      )}
      {!props.approved && !props.complete && (
        <div
          style={{
            fontFamily: "Lato",
            fontStyle: "normal",
            fontWeight: 600,
            fontSize: "14px",
            lineHeight: "20px",
            color: "#000000",
          }}
          className="px-4"
        >
          The progress of JAF is saved after every section. For approval of the
          designated Job, please fill the complete form
        </div>
      )}
    </div>
  );
};

export default JobsList;
