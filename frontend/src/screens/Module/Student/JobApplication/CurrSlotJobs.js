import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import CustomTable from "../../../../components/global/CustomTable/CustomTable";
import { getEligibleJobs } from "../../../../api/studentApi";
import { getCurrSlotJobs } from "../../../../api/studentApi";
import showToast, { showError } from "../../../../utils/showToast";
import { TopBarContent } from "./Components/TopBarContent";
import { getCurrSlotInterns } from "./CurrSlotColumns";
import Screen from "../../../../components/global/Screen";
import { useMediaQuery } from "react-responsive";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

const CurrSlotJobs = () => {
  const authData = useSelector((state) => state.authData.authData);
  const [currJobData, setCurrJobData] = useState([]);
  const isLocked = !authData?.cv_verified || !authData?.fee_paid;

  useEffect(() => {
    if (currJobData.length > 0) {
      const data = currJobData.map((row, index) => {
        return {
          ...row,
          index: index + 1,
          status:
            authData?.jobs_applied &&
            authData.jobs_applied.find((el) => el.job === row._id),
          action: {
            index: index,
            applied:
              authData?.jobs_applied &&
              authData.jobs_applied.find((el) => el.job === row._id),
            job_id: row._id,
          },
          details: index,
        };
      });

      setCurrJobData(data);
    } else {
      getCurrSlotJobs()
        .then((res) => {
          const data = res.data.data.map((row, index) => {
            return {
              ...row,
              index: index + 1,
              status:
                authData?.jobs_applied &&
                authData.jobs_applied.find((el) => el.job === row._id),
              action: {
                index: index,
                applied:
                  authData?.jobs_applied &&
                  authData.jobs_applied.find((el) => el.job === row._id),
                job_id: row._id,
              },
              details: index,
            };
          });

          setCurrJobData(data);
        })
        .catch((e) => {
          showError(e);
        });
    }
  }, [authData]);
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });

  return (
    <>
      <Helmet>
        <title>Job Applications | Placement Portal</title>
        {isPortrait && <meta name="viewport" content="width=900" />}
      </Helmet>
      {isLocked ? (
        <Screen message="Not Open Yet !!Please try again later" />
      ) : currJobData.length === 0 ? (
        <Screen message="No Jobs Found!!" />
      ) : (
        <div className="p-6">
          <div
            className="p-4 bg-white"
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
              // className="text-[28px] font-[600]"
              className="text-[28px] font-[600]"
              style={{
                fontFamily: "Lato",
                fontStyle: "normal",
                fontWeight: "600",
                fontSize: "32px",
                lineHeight: "40px",
              }}
            >
              All Current Slot Internships 
            </h1>
            <p
            style={{
              fontFamily: "Lato",
              fontStyle: "normal",
              fontWeight: "400",
              fontSize: "16px",
              lineHeight: "40px",
            }}><span className="text-[#F76300]">*</span>Please note this only a list of all internship opportunities in the current slot. You might not be eligible for all. Click <Link to = "/student/job-application" className="text-blue-600">here</Link> to Apply</p>

          </div>

          <CustomTable
            column_header={getCurrSlotInterns(currJobData, setCurrJobData)}
            table_data={currJobData}
            sortableColumns={true}
            childComponent={<TopBarContent authData={authData} />}
          />
        </div>
      )}
    </>
  );
};
export default CurrSlotJobs;

