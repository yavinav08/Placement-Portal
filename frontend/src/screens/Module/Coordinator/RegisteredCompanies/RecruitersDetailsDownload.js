import React, { useEffect, useState } from "react";
import BulkDownload from "../../../../components/global/BulkDownload.js";
import { useDispatch } from "react-redux";
import {
  downloadData,
  setDownloadData,
} from "../../../../redux/slices/bulkDataDownload";
import { companyData } from "../../../../redux/slices/bulkDataDownload";
import { Helmet } from "react-helmet";
import { useMediaQuery } from "react-responsive";
import { useNavigate } from "react-router-dom";

const RecruitersDetails = () => {
  let userData = [
    { id: "first_point.full_name", name: "Full Name", isChecked: true },
    { id: "first_point.email", name: "Email", isChecked: true },
    { id: "first_point.contact", name: "Contact No", isChecked: true },
  ];
  let userData1 = [
    { id: "second_point.full_name", name: "Full Name", isChecked: true },
    { id: "second_point.email", name: "Email", isChecked: true },
    { id: "second_point.contact", name: "Contact No", isChecked: true },
  ];
  let userData2 = [
    { id: "company_name", name: "Company Name", isChecked: true },
    { id: "website_url", name: "Website", isChecked: true },
    { id: "organization_type", name: "Organization Type", isChecked: true },
    { id: "industry_sec", name: "Industry Sector", isChecked: true },
    // { id: "office_contact", name: "Office Contact Number", isChecked: true },
    { id: "postal_address", name: "Postel Address", isChecked: true },
  ];

  const dispatch = useDispatch();
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  const navigate = useNavigate();

  useEffect(() => {
    let keys = [];

    keys = keys.concat(userData2.map((el) => el.id));
    keys = keys.concat(userData.map((el) => el.id));
    keys = keys.concat(userData1.map((el) => el.id));
    dispatch(setDownloadData({ typeOfData: "recruiterDetails", keys }));
  }, []);

  return (
    <>
      <Helmet>
        <title>Registered Companies Download | Placement Portal</title>
        {isPortrait && <meta name="viewport" content="width=900" />}
      </Helmet>
      <div className="flex flex-col p-6">
        <div className="flex flex-row items-stretch ">
          <button
            className="self-center font-medium text-m text-blue-600 hover:underline"
            onClick={(e) => {
              e.preventDefault();
              navigate("../registered_companies/details");
            }}
          >
            Registered Companies
          </button>
        </div>
        <div className="flex flex-col h-screen ">
          <div className="grid grid-flow-col gap-4 items-stretch h-24 mt-8 bg-white">
            <div className="flex flex-col place-items-start ">
              <div className="font-bold  mt-6 ml-2 text-3xl">
                Recruiters Details
              </div>
            </div>
            <div className="self-center">
              <div className="self-center"></div>
            </div>
            <div className="flex flex-row self-center item-stretch">
              <div className="self-center"></div>
            </div>

            <div className="flex flex-row  h-8 mt-2 mr-4 bg-white">
              <div className=" pl-[390px] mt-5">
                <button
                  className="bg-blue-600 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded inline-flex items-center"
                  onClick={() => {
                    dispatch(companyData("recruiterDetails"));
                  }}
                >
                  <svg
                    className="fill-white w-4 h-4 mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M13 8V2H7v6H2l8 8 8-8h-5zM0 18h20v2H0v-2z" />
                  </svg>
                  <span className="text-white">Download</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3  grid-flow-col gap-4 items-stretch h-48 mt-2 bg-gray">
            <div className="flex flex-col border-b-2 border-blue-600 h-[236px] mt-2 bg-white">
              <BulkDownload
                userData={userData2}
                heading="Company Details"
                typeOfData="recruiterDetails"
              />
            </div>
            <div className="flex flex-col border-b-2 border-blue-600 h-[236px] mt-2 bg-white">
              <BulkDownload
                userData={userData}
                heading="First POC"
                typeOfData="recruiterDetails"
              />
            </div>
            <div className="flex flex-col border-b-2 border-blue-600 h-[236px] mt-2 bg-white">
              <BulkDownload
                userData={userData1}
                heading="Second POC"
                typeOfData="recruiterDetails"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RecruitersDetails;
