import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import CustomTable from "../../../../components/global/CustomTable/CustomTable";
import { getEligibleJobs, getEligibleJobsWithTag } from "../../../../api/studentApi";
import showToast, { showError } from "../../../../utils/showToast";
import { TopBarContent } from "./Components/TopBarContent";
import { getColumns } from "./Columns";
import Screen from "../../../../components/global/Screen";
import { useMediaQuery } from "react-responsive";
import { Helmet } from "react-helmet";
import Dropdown from 'react-dropdown';
import 'react-dropdown/style.css';

const JobApplication = () => {
  const authData = useSelector((state) => state.authData.authData);
  const [jobData, setJobData] = useState([]);
  const isLocked = !authData?.cv_verified || !authData?.fee_paid;
  const options = [
    'All', "SDE","Design","Core","Consulting","Finance","Other"
  ];
  const defaultOption = options[0];
  const _onSelect = (option) => {
    if(option.value != "All") {
      getEligibleJobsWithTag(option.value)
      .then((res) => {
        const data = res.data.data.map((row, index) => {
          return {
            ...row,
            index: index + 1,
            status:
              authData?.jobs_applied &&
              authData.jobs_applied.find((el) => el.job === row._id),
              action: {
                row: row,
                applied:
                  authData?.jobs_applied &&
                  authData.jobs_applied.find((el) => el.job === row._id),
              },
            // {
            //   index: index,
            //   applied:
            //     authData?.jobs_applied &&
            //     authData.jobs_applied.find((el) => el.job === row._id),
            //   job_id: row._id,
            // },
            details: row._id,
          };
        });
        setJobData(data);
      })
      .catch((e) => {
        showError(e);
      });
    }

    else {
      getEligibleJobs()
          .then((res) => {
            const data = res.data.data.map((row, index) => {
              return {
                ...row,
                index: index + 1,
                status:
                  authData?.jobs_applied &&
                  authData.jobs_applied.find((el) => el.job === row._id),
                action: {
                  row: row,
                  applied:
                    authData?.jobs_applied &&
                    authData.jobs_applied.find((el) => el.job === row._id),
                },
                //  {
                //   index: index,
                //   applied:
                //     authData?.jobs_applied &&
                //     authData.jobs_applied.find((el) => el.job === row._id),
                //   job_id: row._id,
                // },
                details: row._id,
              };
            });

            setJobData(data);
          })
          .catch((e) => {
            showError(e);
          });
    }
  }

  useEffect(() => {
    if (jobData.length > 0) {
      const data = jobData.map((row, index) => {
        return {
          ...row,
          index: index + 1,
          status:
            authData?.jobs_applied &&
            authData.jobs_applied.find((el) => el.job === row._id),
            action: {
              row: row,
              applied:
                authData?.jobs_applied &&
                authData.jobs_applied.find((el) => el.job === row._id),
            },
          //  {
          //   index: index,
          //   applied:
          //     authData?.jobs_applied &&
          //     authData.jobs_applied.find((el) => el.job === row._id),
          //   job_id: row._id,
          // },
          details: row._id,
        };
      });
      setJobData(data);
    } else {
      getEligibleJobs()
        .then((res) => {
          const data = res.data.data.map((row, index) => {
            return {
              ...row,
              index: index + 1,
              status:
                authData?.jobs_applied &&
                authData.jobs_applied.find((el) => el.job === row._id),
                action: {
                  row: row,
                  applied:
                    authData?.jobs_applied &&
                    authData.jobs_applied.find((el) => el.job === row._id),
                },
              // {
              //   index: index,
              //   applied:
              //     authData?.jobs_applied &&
              //     authData.jobs_applied.find((el) => el.job === row._id),
              //   job_id: row._id,
              // },
              details: row._id,
            };
          });

          setJobData(data);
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
      ) : (
        <div className="p-6">
           <div className="flex grow" style={{borderBottom: "1px solid #E8E9EA", boxShadow:"0px 0.3px 0.9px rgba(27, 33, 45, 0.1), 0px 1.6px 3.6px rgba(27, 33, 45, 0.13)",}}>
          <div
            className="p-4 bg-white w-full"
            style={{
              fontFamily: "Lato",
              fontStyle: "normal",
              fontWeight: "600",
              fontSize: "32px",
              lineHeight: "40px",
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
              Job Applications
            </h1>
          </div>
          <div>
          <Dropdown onChange={_onSelect} className="p-4 bg-white" options={options} value={defaultOption} placeholder="Select Job Tag"/>
          </div>
          </div>
          {jobData.length === 0 ? (
        <Screen message="No Jobs Found!!" />
      ) : (
          <CustomTable
            column_header={getColumns(jobData, setJobData)}
            table_data={jobData}
            sortableColumns={true}
            childComponent={<TopBarContent authData={authData} />}
          />
          
      )}
        </div>
      
      )}
    </>
  );
};
export default JobApplication;