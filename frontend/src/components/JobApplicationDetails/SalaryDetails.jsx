import React from "react";
import styles from "./SalaryDetails.module.css"
import { BACKEND_API } from "../../api";
import NA from "../global/NA";
import { Helmet } from "react-helmet";
import { useMediaQuery } from "react-responsive";

function addTrailingZeros(num) {
// Convert input string to a number and store as a variable.
   num = String(num)
    var value = Number(num);      
// Split the input string into two arrays containing integers/decimals
    var res = num.split(".");     
// If there is no decimal point or only one decimal place found.
    if(res.length == 1 || res[1].length < 3) { 
// Set the number to two decimal places
        value = value.toFixed(2);
    }
// Return updated or original number.
return value;
}


const SalaryTable = ({job})=>{
  const programmes = [
    "B.Tech",
    "B.Des",
    "M.Tech",
    "M.Des",
    "MBA",
    "M.A.",
    "M.Sc",
    "Ph.D.",
    "MS(R)",
  ];

  const getRow = (programme) => {
    const salaryDetails =
      job?.salary?.details?.find((el) => el.programme === programme) || {};

    return (
      <tr key={programme}>
        <td className={styles.salary_td}>{programme}</td>
        <td className={styles.salary_td}>
          <div>
           <p>{addTrailingZeros(salaryDetails.ctc || 0)}</p>
          </div>
        </td>
        <td className={styles.salary_td}>
          <div>
           <p>{addTrailingZeros(salaryDetails.base || 0)}</p>
          </div>
        </td>
        <td className={styles.salary_td}>
          <div>
            <p>{addTrailingZeros(salaryDetails.monthly || 0)}</p>
          </div>
        </td>
      </tr>
    );
  };
  const renderProgramerRows = () => {
    return programmes.map((programme) => getRow(programme));
  };

  return  (
  <div className={styles.div3}>
            <table className={styles.salary_table}>
              <thead>
                <tr>
                  <th className={styles.salary_th}>
                    <div className={styles.table_head}>Progamme</div>
                  </th>
                  <th className={styles.salary_th}>
                    <div className={styles.table_head}>
                      CTC (per annum)
                      <p className={styles.table_head_p}>
                        Not including one time payments like joining bonus,
                        retention bonus, stock payments etc.
                      </p>
                    </div>
                  </th>
                  <th className={styles.salary_th}>
                    <div className={styles.table_head}>
                      Base Salary (per annum)
                      <p className={styles.table_head_p}>
                        Including cash components like basic salary, HRA,
                        medical allowance, LTA, conveyance etc.
                      </p>
                    </div>
                  </th>
                  <th className={styles.salary_th}>
                    <div className={styles.table_head}>
                      Monthly Fixed Salary (per month)
                      <p className={styles.table_head_p}>
                        Does not cover benefits like bonus/perk/incentive, other
                        compensation etc.
                      </p>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>{renderProgramerRows()}</tbody>
            </table>
  </div>
  )
}


const SalaryDetails = ({job}) => {
  // console.log("jobbb", job);
  const data = [
    {
    name:"Currency",
      value:job?.salary?.currency || "INR"
    },
    {
    name:"Salary Structure",
      value:  <>
            {
                job?.salary?.salary_structure ?
                 <a target="_blank" rel="noreferrer" 
                 className='text-blue-600' 
                 href={`${job?.salary?.salary_structure}`}>Download</a>:
                 <NA/>
            }
            </>
    },
    {
      name:<SalaryTable job={job}/>,
      width:"w-full"
    },
    {
    name:"One Time Bonus",
      value:job?.salary?.one_time_bonus
    },
    {
    name:"Additional Information",
      value: job?.salary?.additional_info || <NA/>
    }
  ]

  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
 
  return (

    <div className="flex flex-wrap p-3 mt-2">
      <Helmet>
        <title>Job Details | Placement Portal</title>
        {isPortrait && <meta name="viewport" content="width=900" />}
      </Helmet>
            {data.map((item, index) =>
                <div className={"py-4 overflow-auto "+ (item.width?item.width:" w-2/5")}>
                    <div className="text-sm font-normal leading-5 text-[#353B47]">{item.name}</div>
                    <div className="text-sm font-normal leading-5 text-[#1E2532]">{item.value}</div>
                </div>
            )}
        </div>
  );
};

export default SalaryDetails;
