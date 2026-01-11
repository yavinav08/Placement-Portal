import { Action } from "./Components/Action";
import { format } from "date-fns";
import {BASEURL} from "../../../../constant";
import { Link } from "react-router-dom";
import moment from "moment";

const cv_map = {
  tech: "CV1",
  non_tech: "CV2",
  core: "CV3",
};

export const getColumns = (jobData, setJobData) => {
  return [
    {
      Header: "ID",
      accessor: "index",
      disableFilters: true,
    },
    {
      Header: "Company Name",
      accessor: "company.company_name",
    },
    {
      Header: "Designation",
      accessor: "job_designation",
    },
    {
      Header: "Application Deadline",
      accessor: "application_deadline",
      Cell: ({ value }) => {
        return <p>{value ? moment.utc(value).add({hours: 5, minutes:30}).format("DD/MM/YYYY h:mm a") : "NA"}</p>;
      },
    },
    {
      Header: "Status",
      accessor: "status",
      Cell: ({ value }) => {
        if (value && value.profile) {
          return (
            <span className="text-green-600">
              {" "}
              Applied with {cv_map[value.profile]}{" "}
            </span>
          );
        } else {
          return <span className="text-gray-600"> Yet to apply </span>;
        }
      },
    },
    {
      Header: "Action",
      accessor: "action",
      Cell: ({ value }) => {
        return ( 
          <Action jobData={jobData} setJobData={setJobData} value={value} />
        );
      },
    },
    {
      Header: "View Details",
      accessor: "details",
      Cell: ({ value }) => {
        return (
          <Link
            to={`/student/job-application/view/${value}/details`}
            className="text-blue-500 cursor-pointer hover:underline"
            state={value}
          >
            {" "}
            Details{" "}
          </Link>
        );
      },
    },
  ];
};
