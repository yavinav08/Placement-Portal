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

export const getAppliedJobColumns = (appliedJobData, setAppliedJobData) => {
  return [
    {
      Header: "ID",
      accessor: "index",
      disableFilters: true,
    },
    {
      Header: "Company Name",
      accessor: "company_name",
    },
    {
      Header: "Designation",
      accessor: "job_designation",
    },
    {
      Header: "Status",
      accessor: "cv_type",
      Cell: ({ value }) => {
        return (
          <span className="text-blue-600">
           <p className="my-2"> {" "}
            Applied with {cv_map[value]}{" "}</p>
          </span>
        );
        
      },
    },
    {
      Header: "Job Status",
      accessor: "status",
      Cell: ({ value }) => {
        if(value === "shortlist"){
        return (
          <span className="text-green-600 my-2">
            Shortlisted
          </span>
        );
      }else if(value === "waitlist"){
        return (
          <span className="text-yellow-600 my-2">
            Waitlisted
          </span>
        );
      }else{
        return (
          <span className="text-red-600 my-2">
            No Update
          </span>
        );
      }
    }
  },
   
    {
      Header: "View Details",
      accessor: "job_id",
      Cell: ({ value }) => {
        return (
          <Link
            to={`/student/job-application/view/${value}/details`}
            className="text-blue-500 cursor-pointer my-2 hover:underline"
          >
            {" "}
            Details{" "}
          </Link>
        );
      },
    },
  ];
};
