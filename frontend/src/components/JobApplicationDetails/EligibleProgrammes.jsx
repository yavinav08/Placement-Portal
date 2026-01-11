import React, { useEffect, useState } from 'react'
import NA from '../global/NA'
import Degree from '../../screens/Module/Company/JobForm/EligibilityCriteria/Degree'
import { getAllProgrammes } from '../../api'

const YesNo = ({ value }) => {
  return <p className="text-gray-900">{value ? "Yes" : "No"}</p>;
};


function EligibleProgrammes({job}) {
  const data = [
  // {
  //   name:"Percentage X",
  //   value: job?.eligibility?.percentage_in_X || <NA/>
  // },
  // {
  //   name:"Percentage XII",
  //   value: job?.eligibility?.percentage_in_XII || <NA/>
  // },
  {
    name:"Allow Backlogs",
    value:  <YesNo value={job?.eligibility?.allow_backlog} />,
  }
]
  const [branches, setBranches] = useState({});
  const [eligibility, setEligibility] = useState({});

  useEffect(()=>{
    getAllProgrammes().then(
      (res)=>{
          let progs = {};
          res.data?.data?.map((obj)=>{
              progs[obj.programme] = [];
          });
          res.data?.data?.map((obj)=>{
              progs[obj.programme] = [...progs[obj.programme], obj];
          });
          setBranches(progs);
      }
    );
    if(job?.eligible_programmes){
      let elg = {};
      job?.eligible_programmes.map((prog) => {elg[prog.programme]={...prog}});
      setEligibility(elg);
    }
  }, [job?.eligible_programmes])
  return (
    <div className="w-full max-w-[1129px] grid  text-sm bg-white ">

     <div className="flex flex-wrap p-3 mt-2">
            {data.map((item, index) =>
                <div className={"py-4 min-w-[200px] overflow-auto "+ (item.width?item.width:" w-2/5")}>
                    <div className={"text-sm font-normal leading-5 text-[#353B47] " + item.nameClassName}>{item.name}</div>
                    <div className={"text-sm font-normal leading-5 text-[#1E2532] " + item.valueClassname}>{item.value}</div>
                </div>
            )}
        </div>
        {Object.keys(branches).map((branch, ind)=>{return <Degree name={branch} branches={branches[branch]} key={ind} eligibility={eligibility} setEligibility={()=>{}} viewMode={true} opened={ind===0} />})}       
      </div>
  )
}

export default EligibleProgrammes