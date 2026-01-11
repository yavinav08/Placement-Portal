import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import CustomTable from "../../../../components/global/CustomTable/CustomTable";
import { getPrevSlotJobs } from "../../../../api/studentApi";
import showToast, { showError } from "../../../../utils/showToast";
import { TopBarContent } from "./Components/TopBarContent";
import { getPrevColumns } from "./PrevSlotColumns";
import Screen from "../../../../components/global/Screen";
import { useMediaQuery } from "react-responsive";
import { Helmet } from "react-helmet";

const PrevJobs = () => {
  const authData = useSelector((state) => state.authData.authData);
  const [prevJobData, setPrevJobData] = useState([]);
  const isLocked = !authData?.cv_verified || !authData?.fee_paid;

  useEffect(() => {
    if (prevJobData.length > 0) {
      const data = prevJobData.map((row, index) => {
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

      setPrevJobData(data);
    } else {
      getPrevSlotJobs()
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

          setPrevJobData(data);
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
        <title>Intern Applications | Placement Portal</title>
        {isPortrait && <meta name="viewport" content="width=900" />}
      </Helmet>
      {isLocked ? (
        <Screen message="Not Open Yet !!Please try again later" />
      ) : prevJobData.length === 0 ? (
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
              Previous Slot Internship opportunities
            </h1>
          </div>

          <CustomTable
            column_header={getPrevColumns(prevJobData, setPrevJobData)}
            table_data={prevJobData}
            sortableColumns={true}
            childComponent={<TopBarContent authData={authData} />}
          />
        </div>
      )}
    </>
  );
};
export default PrevJobs;
