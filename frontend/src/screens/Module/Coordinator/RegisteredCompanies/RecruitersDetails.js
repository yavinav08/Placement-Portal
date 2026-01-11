import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import CustomTable from "../../../../components/global/CustomTable/CustomTable";
import { format } from "date-fns";
import { getEligibleJobs, getAllCompanies } from "../../../../api";
import { Link, useNavigate } from "react-router-dom";
import Button from "../JobsList/Button";
import { setRecruiter } from "../../../../redux/slices/bulkDataDownload";
import { Helmet } from "react-helmet";
import { useMediaQuery } from "react-responsive";

const RecruitersDetails = () => {
  const navigate = useNavigate();
  const authData = useSelector((state) => state.authData.authData);
  const [allCompanies, setAllCompanies] = useState([]);
  const dispatch = useDispatch();

  const downloadCompany = (companyId) => {
    dispatch(setRecruiter(companyId));
    navigate("/coordinator/registered_companies/download");
  };

  const downloadAllCompanies = () => {
    dispatch(setRecruiter(null));
    navigate("/coordinator/registered_companies/download");
  };

  useEffect(() => {
    getAllCompanies().then((res) => {
      const data = res.data.data.map((row, index) => {
        return {
          ...row,
          index: index + 1,
          poc: row["first_point"]["full_name"] || "-",
          poc_contact: row["first_point"]["contact"] || "-",
          cdetails: row["company_name"],
          organization_type: row["organization_type"] || "-",
        };
      });
      setAllCompanies(data);
      // console.log(data);
    });
  }, []);

  // getAllCompanies().then((res) => {
  //   // console.log(res);
  // });
  const COLUMNS = [
    {
      Header: "ID",
      accessor: "index",
      disableFilters: true,
      disableSortBy: true,
    },
    {
      Header: "Name of Company",
      accessor: "company_name",
    },
    {
      Header: "Organization Type",
      accessor: "organization_type",
    },
    {
      Header: "1st PoC Name",
      accessor: "poc",
    },
    {
      Header: "1st PoC contact",
      accessor: "poc_contact",
    },
    {
      Header: "Download Details",
      accessor: "_id",
      Cell: ({ value }) => {
        return (
          <p
            href={value}
            onClick={() => downloadCompany(value)}
            className={`font-semibold hover:text-blue-500 cursor-pointer flex gap-2 items-center`}
          >
            Download
            <span>
              <svg
                width="12"
                height="14"
                viewBox="0 0 12 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.5 12H10.5C10.9142 12 11.25 12.3358 11.25 12.75C11.25 13.1297 10.9678 13.4435 10.6018 13.4932L10.5 13.5H1.5C1.08579 13.5 0.75 13.1642 0.75 12.75C0.75 12.3703 1.03215 12.0565 1.39823 12.0068L1.5 12H10.5H1.5ZM5.89823 0.00684667L6 0C6.3797 0 6.69349 0.282154 6.74315 0.648229L6.75 0.75V8.438L9.0052 6.18414C9.27147 5.91787 9.68813 5.89366 9.98175 6.11152L10.0659 6.18414C10.3321 6.4504 10.3563 6.86707 10.1385 7.16068L10.0659 7.2448L6.53033 10.7803C6.26406 11.0466 5.8474 11.0708 5.55379 10.8529L5.46967 10.7803L1.93414 7.2448C1.64124 6.9519 1.64124 6.47703 1.93414 6.18414C2.2004 5.91787 2.61707 5.89366 2.91068 6.11152L2.9948 6.18414L5.25 8.44V0.75C5.25 0.370304 5.53215 0.0565091 5.89823 0.00684667L6 0L5.89823 0.00684667Z"
                  fill="#353B47"
                />
              </svg>
            </span>
          </p>
        );
      },
      disableSortBy: true,
    },
    {
      Header: "Company Details",
      accessor: "cdetails",
      Cell: ({ row }) => {
        return (
          <button
            className="bg-blue-600 rounded-sm hover:bg-blue-700 text-white px-6 py-2"
            onClick={() => {
              navigate(`${row.original._id}`);
            }}
          >
            Details
          </button>
        );
      },
      disableSortBy: true,
    },
  ];
  const TopBarContent = () => {
    return (
      <div className="flex justify-start items-center">
        {/* <Link to="/coordinator/registered_companies/download"> */}
          <Button text="Download" svg={true} onClick={downloadAllCompanies} />
        {/* </Link> */}
      </div>
    );
  };

  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <div className="p-6 py-8">
      <Helmet>
        <title>Registered Companies | Placement Portal</title>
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
          Registered Companies
        </h1>
      </div>
      <CustomTable
        column_header={COLUMNS}
        table_data={allCompanies}
        sortableColumns={true}
        childComponent={<TopBarContent />}
      />
    </div>
  );
};
export default RecruitersDetails;
