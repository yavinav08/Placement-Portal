import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Routes, Route, useParams, Link, useLocation } from "react-router-dom";
import {
  approveJAFAction,
  getJAFAction,
  updateJAFAction,
  sendJAFMail,
} from "../../redux/slices/jafData/jafActions";
import Button from "../../screens/Module/Coordinator/JobsList/Button";
import AdditionalDetails from "./AdditionalDetails";
import ApprovalStatus from "./ApprovalStatus";
import BondDetails from "./BondDetails";
import EligibleProgrammes from "./EligibleProgrammes";
import JobDetailHome from "./JobDetailsHome";
import NavBar from "./NavBar";
import SalaryDetails from "./SalaryDetails";
import moment, { localeData } from "moment";
import SelectionProcess from "./SelectionProcess";
import { useState } from "react";
import "../global/Modal/Modal.css";
import InputField from "../global/input/CustomInput";
import { useRef } from "react";
import { Helmet } from "react-helmet";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import styled from "styled-components";
import axios from "axios";
import {BACKEND_API} from "../../api";
import Dropdown from 'react-dropdown';
import 'react-dropdown/style.css';

const Deadline = ({job}) => {
return (
<div className="flex items-center gap-2" style={{marginRight:"10px"}}>
<svg
        width="10"
        height="8"
        viewBox="0 0 10 8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.9496 5.88894L2.03033 3.96967C1.73744 3.67678 1.26256 3.67678 0.96967 3.96967C0.676777 4.26257 0.676777 4.73744 0.96967 5.03033L3.46967 7.53033C3.78152 7.84218 4.29383 7.81894 4.57617 7.48014L9.57617 1.48014C9.84134 1.16193 9.79835 0.689011 9.48014 0.423838C9.16193 0.158665 8.68901 0.201658 8.42383 0.519865L3.9496 5.88894Z"
          fill="#107C10"
        />
      </svg>
        Deadline - {moment.utc(job?.application_deadline).add({hours: 5, minutes: 30}).format("DD/MM/YYYY h:mm a")}
      </div>
)
};

const TestDeadline = ({job}) => {
  return (
  <div className="flex items-center gap-2" style={{marginRight:"10px"}}>
  <svg
          width="10"
          height="8"
          viewBox="0 0 10 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3.9496 5.88894L2.03033 3.96967C1.73744 3.67678 1.26256 3.67678 0.96967 3.96967C0.676777 4.26257 0.676777 4.73744 0.96967 5.03033L3.46967 7.53033C3.78152 7.84218 4.29383 7.81894 4.57617 7.48014L9.57617 1.48014C9.84134 1.16193 9.79835 0.689011 9.48014 0.423838C9.16193 0.158665 8.68901 0.201658 8.42383 0.519865L3.9496 5.88894Z"
            fill="#107C10"
          />
        </svg>
          Test Deadline - {moment.utc(job?.testDate).add({hours: 5, minutes: 30}).format("DD/MM/YYYY h:mm a")}
        </div>
  )
  };

// const Styles = styled.div`
//   .react-datepicker-wrapper,
//   .react-datepicker__input-container,
//   .react-datepicker__input-container input {
//     width: 175px;
//   }

//   .react-datepicker__close-icon::before,
//   .react-datepicker__close-icon::after {
//     background-color: grey;
//   }
// `;

const Approve = ({ job }) => {
  const dispatch = useDispatch();
  let jafData = useSelector((state) => state.jaf.jafData);
  const handleApprove = () => {
    dispatch(approveJAFAction());
  };
  return (
    <div className="flex items-center gap-2">
      <Button text="Approve" onClick={handleApprove} />
    </div>
  );
};



const Approved = () => {
  return (
    <div className="flex items-center">
      <svg
        width="10"
        height="8"
        viewBox="0 0 10 8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.9496 5.88894L2.03033 3.96967C1.73744 3.67678 1.26256 3.67678 0.96967 3.96967C0.676777 4.26257 0.676777 4.73744 0.96967 5.03033L3.46967 7.53033C3.78152 7.84218 4.29383 7.81894 4.57617 7.48014L9.57617 1.48014C9.84134 1.16193 9.79835 0.689011 9.48014 0.423838C9.16193 0.158665 8.68901 0.201658 8.42383 0.519865L3.9496 5.88894Z"
          fill="#107C10"
        />
      </svg>{" "}
      &nbsp; Approved
    </div>
  );
};



const JobDetailRoute = () => {
  const params = useParams();
  const dispatch = useDispatch();
  const job = useSelector((state) => state.jaf.jafData);
  const authData = useSelector((state) => state.authData.authData);
  const [openModal, setOpenModal] = useState(false);
  const [openModal2, setOpenModal2] = useState(false);
  const [openModal3, setOpenModal3] = useState(false);
  const deadline_ref = useRef();
  const testdeadline_ref = useRef();

  const SendMail = ({ job }) => {
    const dispatch = useDispatch();
    let jafData = useSelector((state) => state.jaf.jafData);
    const handleSendMail = () => {
      setOpenModal3(!openModal3);
      //dispatch(sendJAFMail("creation"));
    };
    return (
      <div className="flex items-center gap-2">
        <Button text="Send Mail" onClick={handleSendMail} />
      </div>
    );
  };

  const JobTag = ({ job }) => {
    const [jobTag, setJobTag] = useState(job?.tag || "");
    const options = [
      "SDE","Design","Core","Consulting","Finance","Other"
    ];
    const _onSelect = (option) => {
      dispatch(updateJAFAction({ tag: option.value }));

    }
    return(
      <div className="flex flex-row items-center">
        <div>Select Tag for Job: </div>
        <Dropdown onChange={_onSelect} className="p-4 bg-white" options={options} value={jobTag} placeholder="Select Job Tag" />
      </div>
    );
  }

  const Slot=({job})=> {
    const [slots, setSlots] = useState([]);
    const [selectedValue, setSelectedValue] = useState(job?.spot_slot?.name || "");

    useEffect(() => {
      const fetchData = async () => {
        try {
          // console.log("Fetched Slots data");
          const response = await axios.get(`${BACKEND_API}/slotspot`); // Replace '/slots' with API endpoint
          const fetchedSlots = response.data.data;
          // const fetchedSlots=["1","1.2","1.3"];
          
          if (Array.isArray(fetchedSlots)) {
            setSlots(fetchedSlots);
          } else {
            console.error('Invalid slots data:');
            // console.error('Invalid slots data:', fetchedSlots);
          }
        } catch (error) {
          console.error('Error fetching slots:');
          // console.error('Error fetching slots:', error);
        }
      };
      fetchData();
    }, []);
    const handleSlotChange = (e) => {
      var val=e.target.value;
      const slt=slots.filter((slot)=> {return slot.name===val});
      dispatch(updateJAFAction({ spot_slot:slt[0].name, is_spot_slot_done:true }));    //<--- creates error
      // setSelectedValue(val);
      
    };
    return (
      <div>
        <label htmlFor="slot">Select a slot for Test:</label>
        <select id="slot" name="slot" onChange={handleSlotChange} >
          <option disabled hidden selected>{job?.spot_slot?.name || "Select Slot"}</option>
          {/* {// console.log("Job",job)} */}
          {/* <option disabled hidden selected>{job?.status==='Approved'?(selectedValue):('Slot 1')}</option> */}
          {Array.isArray(slots) &&
            slots.map((slot) => (
              <option key={slot.id} value={slot.id} selected={selectedValue == slot.name}>
                {slot.name}
              </option>
            ))}
        </select>
      </div>
    );
  };

  // const TestdatePicker=({job})=> {
  //   const [testDate, settestDate] = useState(null);
  //   const dateReset=()=>{
  //     settestDate(null);
  //   }
  //   const handleDateChange = (date) => {
  //     settestDate(date);
  //     // dispatch(updateJAFAction({ test_date:moment.utc(date).subtract({hours:5,minutes:30}) }));
  //   }
  //   return (
  //     // job?.status==='Approved'?(<p>{job?.test_date.toString()}</p>):(
  //     <Styles>
  //       <div>
  //         <div style={{ display: "flex" }}>
  //           <p style={{marginRight:"10px"}}>Set test Date & Time:</p>
  //           <DatePicker
  //             isClearable
  //             filterDate={d => {
  //               return new Date() > d;
  //             }}
  //             placeholderText="Select Date & Time"
  //             showTimeSelect
  //             dateFormat="MMMM d, yyyy h:mmaa"
  //             selected={testDate}
  //             selectsStart
  //             testDate={testDate}
  //             onChange={date=>handleDateChange(date)}
  //           />
  //         </div>
  //       </div>
  //     </Styles>
  //     // )
  //   );
  // }



  useEffect(() => {
    if ((params && params.jafId && !job) || job._id !== params.jafId) {
      dispatch(getJAFAction(params.jafId,authData.role));
    }
  }, []);

  const location = useLocation();

  const handleSetDeadline = () => {
    setOpenModal(!openModal);
    // console.log("deadline",deadline_ref.current.value)
    dispatch(
      updateJAFAction({ application_deadline:moment.utc(deadline_ref.current.value).subtract({hours:5,minutes:30}) })
    );
  };

  const handlesSendMailApprove = (type) => {
    setOpenModal3(!openModal3);
    dispatch(sendJAFMail(type));
  };

  const handleSetTestDeadline = () => {
    setOpenModal2(!openModal2);
    dispatch(
      updateJAFAction({ testDate:moment.utc(testdeadline_ref.current.value).subtract({hours:5,minutes:30}) })
    );
  };

  const toggleModal = () => {
    setOpenModal(!openModal);
  };

  const toggleModal2 = () => {
    setOpenModal2(!openModal2);
  };
  const toggleModal3 = () => {
    setOpenModal3(!openModal3);
  };
  const Incomplete = () => {
    return (
      <div>
        Incomplete JAF
      </div>
    )
  }

  if (openModal) {
    document.body.classList.add("active-modal");
  } else {
    document.body.classList.remove("active-modal");
  }
  if (openModal2) {
    document.body.classList.add("active-modal");
  } else {
    document.body.classList.remove("active-modal");
  }
  if (openModal3) {
    document.body.classList.add("active-modal");
  } else {
    document.body.classList.remove("active-modal");
  }
  const navList = [
    {
      header: "Job Details",
      to: "details",
      element: <JobDetailHome job={job} />,
    },
    {
      header: "Eligible Programmes and Departments",
      to: "eligibility",
      element: <EligibleProgrammes job={job} />,
    },
    {
      header: "Salary Details",
      to: "salary",
      element: <SalaryDetails job={job} />,
    },
    {
      header: "Selection Process",
      to: "selection",
      element: <SelectionProcess job={job} />,
    },
    {
      header: "Bond/Service Contract",
      to: "bond",
      element: <BondDetails job={job} />,
    },
    {
      header: "Additional Details",
      to: "additional",
      element: <AdditionalDetails job={job} />,
    },
    {
      header: "Approval Status and Dates",
      to: "approval",
      element: <ApprovalStatus job={job} />,
    },
  ];


  const renderEditbutton = ()=>{
    if(!authData||!job)return null;
    //// console.log(authData)
    if(authData.role==="coordinator" || (
      authData.role==="company"&&job.status!=="Approved"
    )){
      return (
            <Link
              to={`../jobform/edit/${job?._id}/${location.pathname
                .split("/")
                .pop()}`}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 21 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.94 3.99957L17.001 9.06057L7.06283 18.9987C6.78596 19.2755 6.44162 19.4754 6.06386 19.5784L0.948166 20.9736C0.388292 21.1263 -0.125438 20.6125 0.0272554 20.0527L1.42244 14.937C1.52547 14.5592 1.7253 14.2149 2.00217 13.938L11.94 3.99957ZM19.0312 1.96967C20.4286 3.36713 20.4286 5.63287 19.0312 7.03033L18.061 7.99957L13 2.93957L13.9705 1.96967C15.368 0.572208 17.6337 0.572208 19.0312 1.96967Z"
                  fill="#212121"
                />
              </svg>
            </Link>
      )
    }
    
    return null
  }
  return (
    <div className="p-6">
      <Helmet>
        <title>View JAF | Placement Portal</title>
      </Helmet>
      <div
        className="p-2 px-4 bg-white"
        style={{
          boxShadow:
            "0px 0.3px 0.9px rgba(27, 33, 45, 0.1), 0px 1.6px 3.6px rgba(27, 33, 45, 0.13)",
        }}
      >
        <div className="flex items-center justify-between w-full px-2">
          {job && (
            <h1 className="text-[32px] my-2 font-[600]">
              {job?.job_designation} ({job?.company?.company_name})
            </h1>
          )}
          <div className="flex gap-6 items-center">

          {authData?.role === "coordinator" && job?.status=="Incomplete" && 
            <Incomplete />}

            <div className="flex items-center gap-2">
            {authData?.role === "coordinator" && job?.status!="Incomplete" &&
            job?.application_deadline && 
             (
              <Deadline job={job} />
            )}
                    {authData?.role === "coordinator" && job?.status!="Incomplete" &&
            job?.testDate && 
             (
              <TestDeadline job={job} />
            )}
          

          {/* {authData?.role === "coordinator" &&
            job?.application_deadline &&
            job?.status != "Approved" &&  <Approve job={job} />} */}
          
          {authData?.role === "coordinator" &&
            job?.status != "Approved" &&  <Approve job={job} />}
          
          {authData?.role === "coordinator" &&
            job?.status == "Approved" &&  <SendMail job={job} />}

          {authData?.role === "coordinator" && job?.status == "Approved" &&  (
            <Approved />
          )}
                   {renderEditbutton()}
          </div>
          
        </div>
        </div>

        <NavBar navList={navList} state={job} />
        <Routes>
          {navList.map((item, idx) => (
            <Route
              key={idx}
              exact
              path={`/${item.to}`}
              element={item.element}
            />
          ))}
        </Routes>

        <div className="flex items-center justify-between w-full px-2">


        {authData?.role === "coordinator" && job?.status!="Incomplete" &&
             (
              <Button text="Set Deadline"  onClick={toggleModal} />
             )
            }

        {authData?.role === "coordinator" && job?.status!="Incomplete" &&
          (
            <JobTag job={job} />
          )
          }
          {authData?.role === "coordinator" && job?.status!="Incomplete" &&
             (
              <Slot job={job} />
              
            )}

          {openModal && (
            <div className="modal">
              <div className="overlay">
                <div className="modal-content">
                  <div className="modal-content_header">
                    <h2 className="text-lg">Set Application Deadline</h2>

                    <button className="close_modal" onClick={toggleModal}>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 15 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M14.1016 1.60156L8.20312 7.5L14.1016 13.3984L13.3984 14.1016L7.5 8.20312L1.60156 14.1016L0.898438 13.3984L6.79688 7.5L0.898438 1.60156L1.60156 0.898438L7.5 6.79688L13.3984 0.898438L14.1016 1.60156Z"
                          fill="#1B212D"
                        />
                      </svg>
                    </button>
                  </div>
                  <div className="modal-content_cotents py-4 flex gap-6 items-center">
                    <InputField
                      inputRef={deadline_ref}
                      type={"datetime-local"}
                      label={""}
                      placeholder={""}
                    />
                    <Button text="Save" onClick={handleSetDeadline} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {openModal2 && (
            <div className="modal">
              <div className="overlay">
                <div className="modal-content">
                  <div className="modal-content_header">
                    <h2 className="text-lg">Set Test Deadline</h2>

                    <button className="close_modal" onClick={toggleModal2}>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 15 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M14.1016 1.60156L8.20312 7.5L14.1016 13.3984L13.3984 14.1016L7.5 8.20312L1.60156 14.1016L0.898438 13.3984L6.79688 7.5L0.898438 1.60156L1.60156 0.898438L7.5 6.79688L13.3984 0.898438L14.1016 1.60156Z"
                          fill="#1B212D"
                        />
                      </svg>
                    </button>
                  </div>
                  <div className="modal-content_cotents py-4 flex gap-6 items-center">
                    <InputField
                      inputRef={testdeadline_ref}
                      type={"datetime-local"}
                      label={""}
                      placeholder={""}
                    />
                    <Button text="Save" onClick={handleSetTestDeadline} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {openModal3 && (
            <div className="modal">
              <div className="overlay">
                <div className="modal-content">
                  <div className="modal-content_header">
                    <h2 className="text-lg">Confirm Send Mail</h2>

                    <button className="close_modal" onClick={toggleModal3}>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 15 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M14.1016 1.60156L8.20312 7.5L14.1016 13.3984L13.3984 14.1016L7.5 8.20312L1.60156 14.1016L0.898438 13.3984L6.79688 7.5L0.898438 1.60156L1.60156 0.898438L7.5 6.79688L13.3984 0.898438L14.1016 1.60156Z"
                          fill="#1B212D"
                        />
                      </svg>
                    </button>
                  </div>
                  <div className="modal-content_cotents py-4 flex gap-6 items-center">
                    Are you sure you want to send mail to all applicants? Please note that this action cannot be undone. <br/>                   </div>
                  <div className="modal-content_cotents py-4 flex gap-6 items-center">
                    
                  <Button text="Send Update Mail" onClick={()=>{handlesSendMailApprove("update")}} />
                    <Button text="Send First Info" onClick={()=>{handlesSendMailApprove("creation")}} />
                    
                  </div>
                </div>
              </div>
            </div>
          )}


        {authData?.role === "coordinator" && job?.status == "Approved" && (
              (
                          <Button text="Set Test DatePicker"  onClick={toggleModal2} />
              )
          )}

          </div>
      </div>
    </div>
  );
};
export default JobDetailRoute;