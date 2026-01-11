import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import CustomTable from "../../../../components/global/CustomTable/CustomTable";
import { getEligibleJobs, getEligibleJobsWithTag, getAppliedJobsSlotWise, getAllAppliedJobs} from "../../../../api/studentApi";
import showToast, { showError } from "../../../../utils/showToast";
import { TopBarContent } from "./Components/TopBarContent";
import { getAppliedJobColumns } from "./AppliedJobColumns";
import Screen from "../../../../components/global/Screen";
import { useMediaQuery } from "react-responsive";
import { Helmet } from "react-helmet";
import Dropdown from 'react-dropdown';
import axios from "axios";
import { BACKEND_API } from "../../../../constant";
import 'react-dropdown/style.css';

const AppliedJobsScreen = (props) => {
  const authData = useSelector((state) => state.authData.authData);
  const [appliedJobData, setAppliedJobData] = useState([]);
  const [shortlistJobData,setShortListJobData]=useState([]);
  const [waitlistJobData,setWaitListJobData]=useState([]);
  const isLocked = !authData?.cv_verified || !authData?.fee_paid;
  const [options, setOptions] = useState([{ value: 'All', label: 'All' }]);
  const fetchAppliedJobsData = async () => {
    try {
      const response = await axios.get(`${BACKEND_API}/slotspot/current`); // Replace '/slots' with API endpoint
      const fetchedSlot = response.data.data;
      const resp = await axios.get(`${BACKEND_API}/slotspot`); // Replace '/slots' with API endpoint
          const fetchedSlots = resp.data.data;
          if (Array.isArray(fetchedSlots)) {
            // console.log(fetchedSlots)
            fetchedSlots.forEach((slot) => {
              options.push({ value: slot._id, label: slot.name });
            });

          } else {
            console.error('Invalid slots data:');
          }
      // getAppliedJobsSlotWise(fetchedSlot._id)
      //   .then((res) => {
      //     const data = res.data.data.map((row, index) => {
      //       return {
      //         ...row,
      //         index: index + 1,
      //         details: index,
      //       };
      //     });
      //     let data2=[];
      //     let data3=[];
      //      for (var i = 0; i < data.length; i++) {
      //      if (data[i].status === "shortlist") {
      //       data2 = [...data2, data[i]];
      //     }if(data[i].status==="waitlist"){
      //       data3 = [...data3, data[i]];
      //     }
      //   }
      //     setAppliedJobData(data);
      //     setShortListJobData(data2);
      //     setWaitListJobData(data3);
      //     // console.log(data,waitlistJobData);
      //   })
      //   .catch((e) => {
      //     showError(e);
      //   });
          getAllAppliedJobs()
            .then((res) => {
              const data = res.data.data.map((row, index) => {
                return {
                  ...row,
                  index: index + 1,
                  details: index,
                };
              });
              let data2=[];
              let data3=[];
                for (var i = 0; i < data.length; i++) {
                if (data[i].status === "shortlist") {
                data2 = [...data2, data[i]];
                }if(data[i].status==="waitlist"){
                  data3 = [...data3, data[i]];
                }
              }
              setAppliedJobData(data);
              setShortListJobData(data2);
              setWaitListJobData(data3);
            })
            .catch((e) => {
              showError(e);
            });

     
    } catch (error) {
      console.error('Error fetching slots:');
    }
  };
  const defaultOption = options[0];
  const _onSelect = (option) => {
    if(option.value != "All") {
      //getAppliedJobsSlotWise(option.value)
      getAllAppliedJobs()
      .then((res) => {
        const data = res.data.data.map((row, index) => {
          return {
            ...row,
            index: index + 1,
            details: index,
          };
        });
          let data2=[];
          let data3=[];
           for (var i = 0; i < data.length; i++) {
           if (data[i].status === "shortlist") {
            data2 = [...data2, data[i]];
          }if(data[i].status==="waitlist"){
            data3 = [...data3, data[i]];
          }
        }
          setAppliedJobData(data);
          setShortListJobData(data2);
          setWaitListJobData(data3);
      })
      .catch((e) => {
        showError(e);
      });
    }

    else {
      getAllAppliedJobs()
          .then((res) => {
            const data = res.data.data.map((row, index) => {
              return {
                ...row,
                index: index + 1,
                details: index,
              };
            });
               let data2=[];
          let data3=[];
           for (var i = 0; i < data.length; i++) {
           if (data[i].status === "shortlist") {
            data2 = [...data2, data[i]];
          }if(data[i].status==="waitlist"){
            data3 = [...data3, data[i]];
          }
        }
          setAppliedJobData(data);
          setShortListJobData(data2);
          setWaitListJobData(data3);
          })
          .catch((e) => {
            showError(e);
          });
    }
  }

  useEffect(() => {
    if (appliedJobData.length > 0) {
      const data = appliedJobData.map((row, index) => {
        return {
          ...row,
          index: index + 1,
          details: index,
        };
      });
          let data2=[];
          let data3=[];
           for (var i = 0; i < data.length; i++) {
           if (data[i].status === "shortlist") {
            data2 = [...data2, data[i]];
          }if(data[i].status==="waitlist"){
            data3 = [...data3, data[i]];
          }
        }
          setAppliedJobData(data);
          setShortListJobData(data2);
          setShortListJobData(data3);
    } else {
      fetchAppliedJobsData();
      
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
        <div className="">
           {/* <div className="flex grow" style={{borderBottom: "1px solid #E8E9EA", boxShadow:"0px 0.3px 0.9px rgba(27, 33, 45, 0.1), 0px 1.6px 3.6px rgba(27, 33, 45, 0.13)",}}>
          <div
            className=" bg-white w-full"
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
              Applied Jobs
            </h1>
          </div>
          <div>
          <Dropdown onChange={_onSelect} className="p-4 bg-white w-36" options={options} value={defaultOption} placeholder="Select Job Tag"/>
          </div>
          </div> */}
       
        {props.status===1&&(
            <>
            {(appliedJobData.length === 0) ? (
              <div> 

             <Screen message="No Applied Jobs Found!!"> </Screen>
             </div>
            ):(
                <CustomTable
            column_header={getAppliedJobColumns(appliedJobData, setAppliedJobData)}
            table_data={appliedJobData}
            sortableColumns={true}
          childComponent={<TopBarContent authData={authData} _onSelect={_onSelect} options={options} value={defaultOption}/>}
          />
            )}
        </> 
        )}
        {props.status===2&&(
             <>
            {(shortlistJobData.length === 0) ? (
             <Screen message="No Applied Jobs Found!!"> </Screen>
            ):(
                <CustomTable
            column_header={getAppliedJobColumns(shortlistJobData, setShortListJobData)}
            table_data={shortlistJobData}
            sortableColumns={true}
            childComponent={<TopBarContent authData={authData} _onSelect={_onSelect} options={options} value={defaultOption}/> }
          />
            )}
        </>
         
        )}
        {props.status===3&&(
            <>
            {(waitlistJobData.length === 0) ? (
             <Screen message="No Applied Jobs Found!!"> </Screen>
            ):(
                <CustomTable
            column_header={getAppliedJobColumns(waitlistJobData, setWaitListJobData)}
            table_data={waitlistJobData}
            sortableColumns={true}
            childComponent={<TopBarContent authData={authData} _onSelect={_onSelect} options={options} value={defaultOption}/>}
          />
            )}
        </>
            
      )}
        </div>
      
      )}
    </>
  );
};
export default AppliedJobsScreen;