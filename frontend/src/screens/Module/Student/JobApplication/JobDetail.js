import React from "react";
import { useLocation, Routes, Route } from "react-router-dom";
import { TabularNavBar } from "../../../../components/global/TabularNavBar/TabularNavBar";
import { ApprovalStatus } from "./Components/ApprovalStatus";
import { BondContract } from "./Components/BondContract";
import { Eligibility } from "./Components/Eligibility";
import { EligiblePrograms } from "./Components/EligiblePrograms";
import { JobDetailHome } from "./Components/JobDetailHome";
import { SalaryDetail } from "./Components/SalaryDetail";
import { SelectionProcess } from "./Components/SelectionProcess";
const navList = [
  {
    header: "Job Details",
    to: "jobdetail",
    element: <JobDetailHome />,
  },
  {
    header: "Eligibility",
    to: "eligibility",
    element: <Eligibility />,
  },
  {
    header: "Salary Details",
    to: "salary-details",
    element: <SalaryDetail />,
  },
  {
    header: "Selection Process",
    to: "selection-process",
    element: <SelectionProcess />,
  },
  {
    header: "Bond/Service Contract",
    to: "bond-contract",
    element: <BondContract />,
  },
  {
    header: "Eligible Programmes and Departments",
    to: "eligible-programmes",
    element: <EligiblePrograms />,
  },
  {
    header: "Approval Status and Dates",
    to: "approval-status",
    element: <ApprovalStatus />,
  },
];
const JobDetail = () => {
  const location = useLocation();
  const job = location.state;
  return (
    <div className="p-6">
      <div
        className="p-2 px-4 bg-white"
        style={{
          boxShadow:
            "0px 0.3px 0.9px rgba(27, 33, 45, 0.1), 0px 1.6px 3.6px rgba(27, 33, 45, 0.13)",
        }}
      >
        <h1 className="text-[28px] font-[600]">{job.company.company_name}</h1>
        <TabularNavBar navList={navList} state={job} />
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
      </div>
    </div>
  );
};
export default JobDetail;
