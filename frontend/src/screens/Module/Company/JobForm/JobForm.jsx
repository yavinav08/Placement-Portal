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
import { Helmet } from "react-helmet";

const JobFrom = () => {
  let sidenavbararr = companysidenav;
  const params = useParams();
  const dispatch = useDispatch();
  const jafData = useSelector((state) => state.jaf.jafData);
  const authData = useSelector((state) => state.authData.authData);

  useEffect(() => {
    if ((params && params.jafId && !jafData) || jafData._id !== params.jafId) {
      dispatch(getJAFAction(params.jafId, authData.role));
    }
  }, []);
  return (
    <>
      <Helmet>
        <title>JAF Form| Placement Portal</title>
      </Helmet>
      <div className="flex flex-col mt-2 mx-8 ">
        <div className="flex">
          <p className="font-semibold text-4xl">Job Application Form </p>
        </div>

        <div className="flex flex-col font-[Lato]">
          <div className="flex flex-col mt-8 ">
            <CompanySideNav sidenavbararr={sidenavbararr} />
            <Routes>
              <Route path="/details/*" element={<JobDetails />} />
              <Route path="/selection/*" element={<SelectionProcess />} />
              <Route path="/salary/*" element={<SalaryDetails />} />
              <Route path="/eligibility/*" element={<EligibilityCriteria />} />
              <Route path="/bond/*" element={<BondContract />} />
              <Route path="/additional/*" element={<AdditionalDetails />} />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
};

export default JobFrom;
