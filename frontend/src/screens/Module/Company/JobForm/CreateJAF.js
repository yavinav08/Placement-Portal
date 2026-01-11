import React, { useEffect } from "react";
import { Routes, Route, Link, useParams } from "react-router-dom";
import CompanySideNav from "../../../../components/Company/CompanySideNav/CompanySideNav.js";
import { companysidenav } from "../../../../constant/sidenavbarcontent.js";
import AdditionalDetails from "./Additional/AdditionalDetails.jsx";
import BondContract from "./BondContract/BondContract.jsx";
import EligibilityCriteria from "./EligibilityCriteria/EligibilityCriteria.jsx";
import JobDetails from "./JobDetails/JobDetails.jsx";
import SelectionProcess from "./SelectionProcess/SelectionProcess.js";
import SalaryDetails from "./SalaryDetails/SalaryDetails.js";
import { useDispatch, useSelector } from "react-redux";
import { getJAFAction } from "../../../../redux/slices/jafData/jafActions.js";
import {
  setJAF,
  updateJAF,
} from "../../../../redux/slices/jafData/jafSlice.js";
import ConfirmJAFModal from "./JAFConfirmModal.jsx";
import { Helmet } from "react-helmet";

const CreateJAF = () => {
  let sidenavbararr = companysidenav;

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setJAF(null));
  }, []);
  return (
    <>
      <Helmet>
        <title>New JAF | Placement Portal</title>
      </Helmet>
      <div className="flex flex-col mt-2 mx-8">
        <div className="flex flex-col">
          <p className="font-semibold text-4xl">Job Application Form</p>
          <p className="text-sm mt-1 text-red-500">* Save your data by clicking the bottom button on each page.</p>
        </div>

        <div className="flex flex-col ">
          <div className="flex flex-col mt-8">
            <CompanySideNav sidenavbararr={sidenavbararr} />
            <JobDetails />
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateJAF;
