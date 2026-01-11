import CustomTable from "../../../../components/global/CustomTable/CustomTable";
import { getJobsFromCompany, getRegisteredStudents } from "../../../../api";
import showToast, { showError } from "../../../../utils/showToast";
import React, { useEffect, useState } from "react";
import Button from "../JobsList/Button";
import moment, { localeData } from "moment";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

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

const GetNumberOfStudents = ({ id }) => {
  const [num, setNum] = useState(0);
  getRegisteredStudents(id)
    .then((res) => {
      setNum(res.data.data.length);
    })
    .catch((e) => {
      showError(e);
    });
  // console.log(num);
  return <div>{num}</div>;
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
            navigate(`job_list/${props.row.original._id}/registered_students/`);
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

const JobsList = () => {
  const authData = useSelector((state) => state.authData.authData);
  const [data, setData] = useState([]);
  useEffect(() => {
    getJobsFromCompany()
      .then((res) => {
        const dataa = res.data.data.map((row, index) => {
          return {
            ...row,
            index: index + 1,
            button: row.status,
            jaf_details: row.status,
          };
        });
        setData(dataa);
      })
      .catch((e) => {
        showToast({
          type: "error",
          message: e.response.data?.message || "Something went wrong",
        });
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
      Header: "Status",
      accessor: "status",
      Cell: ({ value }) => {
        return <Approve value={value} />;
      },
    },
    {
      Header: "Registered Students",
      accessor: "jaf_details",
      Cell: ({ row }) => {
        return <p>{row.original.registered_students || 0}</p>;
      },
    },
    {
      Header: "",
      accessor: "button",
      Cell: ({ row }) => {
        return <CellButton row={row} />;
      },
      disableFilters: true,
    },
  ];
  return (
    <div>
      <CustomTable
        column_header={columns}
        table_data={data}
        disablePagination={true}
        disableSearch={true}
      />
    </div>
  );
};

export default JobsList;
