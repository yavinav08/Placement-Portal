import React, { useState } from "react";
import { ReactComponent as ArrowDown } from "../../../../../assets/ArrowDown.svg";
import { ReactComponent as Tick } from "../../../../../assets/Tick.svg";
import { ReactComponent as Registration } from "../../../../../assets/Registration.svg";
import { ReactComponent as Preference } from "../../../../../assets/Preference.svg";
import { ReactComponent as Note } from "../../../../../assets/Note.svg";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import moment from "moment";

export const Accordian = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const authData = useSelector((state) => state.authData.authData);
  // console.log(authData);
  const items = [
    {
      title: "Registration",
      icon: <Registration />,
      children: (
        <div className="flex-grow flex flex-col justify-between ">
         {/* <div className="text-sm text-red-600 font-semibold">
            Deadline for registration:{" "}
            {moment
              .utc(authData?.deadlines?.resume_deadline)
              .format("DD/MM/YYYY")}
          </div>*/}
          <div className="text-sm text-[#5F646C] font-normal">
            Complete all the steps below to participate in the Placement process
          </div>
          <div className="flex flex-wrap justify-evenly min-h-14 my-4">
            <div className="flex flex-col items-center justify-between">
              {authData?.registration_complete && <Tick />}
              <div className="text-sm text-[#1E2532] font-semibold">Step 1</div>
              <Link
                className="text-[#2164E8] text-xs cursor-pointer cursor-pointer hover:underline"
                to="profile/basic-information"
              >
                Profile Update
              </Link>
            </div>
            <div className="flex flex-col items-center justify-between">
              {authData?.cv && <Tick />}
              <div className="text-sm text-[#1E2532] font-semibold">Step 2</div>
              <Link
                className="text-[#2164E8] text-xs cursor-pointer cursor-pointer hover:underline"
                to="cv-upload"
              >
                CV Upload
              </Link>
            </div>
            <div className="flex flex-col items-center justify-between">
              {authData?.fee_paid && <Tick />}
              <div className="text-sm text-[#1E2532] font-semibold">Step 3</div>
              <Link
                className="text-[#2164E8] text-xs cursor-pointer cursor-pointer hover:underline"
                to="fee-payment"
              >
                Fee Payment
              </Link>
            </div>
          </div>
        </div>
      ),
    },
    // {
    //   title: "Preference List",
    //   icon: <Preference />,
    //   children: (
    //     <div className="grow flex flex-col justify-between">
    //       <div className="text-sm text-red-600 font-semibold">
    //         Deadline for pereference list is :{" "}
    //         {moment
    //           .utc(authData?.deadlines?.preference_list_deadline)
    //           .format("DD/MM/YYYY")}
    //       </div>
    //       <div className="text-sm text-[#5F646C] font-normal mt-2">
    //         Fill out your preference order of companies/job profiles. Your
    //         Preference List will be used to schedule your interviews accordingly
    //       </div>
    //       <div className="grow flex justify-end items-end">
    //         {!authData.cv_verified && (
    //           <button className="my-2 rounded-sm bg-[#2164E8] text-white h-8 py-1.5 px-5 flex justify-center items-center text-sm font-semibold cursor-not-allowed opacity-50">
    //             Preference List
    //           </button>
    //         )}
    //         {authData.cv_verified && (
    //           <Link
    //             to="preferences"
    //             className="my-2 rounded-sm bg-[#2164E8] text-white h-8 py-1.5 px-5 flex justify-center items-center text-sm font-semibold"
    //           >
    //             Preference List
    //           </Link>
    //         )}
    //       </div>
    //     </div>
    //   ),
    // },
    {
      title: "Apply for Job",
      icon: <Note />,
      children: (
        <div className="grow flex flex-col justify-between">
          <div className="text-sm text-[#5F646C] font-normal mt-2">
            Apply for jobs in which you are interested from the list of
            companies/job profiles. You can apply using the CVs you have already
            uploaded
          </div>
          <div className="grow flex justify-end items-end">
            {!authData.cv_verified && (
              <button className="my-2 rounded-sm bg-[#2164E8] text-white h-8 py-1.5 px-5 flex justify-center items-center text-sm font-semibold cursor-not-allowed opacity-50">
                Apply for Job
              </button>
            )}
            {authData.cv_verified && (
              <Link
                to="job-application"
                className="my-2 rounded-sm bg-[#2164E8] text-white  h-8 py-1.5 px-5 flex justify-center items-center text-sm font-semibold"
              >
                Apply for Job
              </Link>
            )}
          </div>
        </div>
      ),
    },
  ];
  return (
    <div className="flex flex-col h-full overflow-auto ">
      {items.map((item, index) => (
        <AccordianItem
          key={index}
          item={item}
          isActive={activeIndex === index}
          setActive={() => setActiveIndex(index)}
        />
      ))}
    </div>
  );
};

const AccordianItem = ({ item, isActive, setActive }) => {
  return isActive ? (
    <div className="max-w-[31.3rem] min-h-52 flex flex-grow flex-col bg-white px-6 py-4 border-l-4 border-[#2164E8] ">
      <div className="flex items-center">
        {item.icon}
        <div className="text-[28px] font-semibold text-[#1E2532] ml-3">
          {item.title}
        </div>
      </div>
      {item.children}
    </div>
  ) : (
    <div
      className="w-full flex justify-between bg-white items-center py-3 px-6  cursor-pointer"
      onClick={setActive}
    >
      <div className="text-base font-bold">{item.title}</div>
      <ArrowDown className="cursor-pointer" />
    </div>
  );
};
