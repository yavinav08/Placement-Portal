import React from 'react'
import NA from '../global/NA'

function Academics({student}) {
  const data = [
     {
      name:"Major Information",
      nameClassName:"text-lg text-gray-900 font-bold",
      noValue:true,
      width:"w-full"
    },
    {
      name:"Year of Admission",
      value:student?.year_of_admission
    },
     {
      name:"Active Backlogs",
      value:student?.backlogs
    },
    {
        name:"Major Department",
        value:student?.major?.department,
    },
    {
        name:"Major CPI",
        value:student?.major_cpi,
    },
    {
        name:"Major Programme",
        value:student?.major?.programme,
    },
    {
        name:"Major Discipline",
        value:student?.major?.discipline,
    },
     {
      name:"Minor Information",
      nameClassName:"text-lg text-gray-900 font-bold",
      noValue:true,
      width:"w-full"
    },
     {
        name:"Minor Department",
        value:student?.minor?.department,
    },
    {
        name:"Minor Programme",
        value:student?.minor?.programme,
    },
     {
        name:"Minor Discipline",
        value:student?.minor?.discipline,
    },
     {
      name:"Minor Year of Admission",
      value:student?.year_of_minor_admission
    },
    //  {
    //   name:"Minor CPI",
    //   value:student?.minor_cpi
    // },
]
  return (
  <div className="flex flex-wrap p-3 mt-2">
            {data.map((item, index) =>
                <div className={"py-4 min-w-[200px] overflow-auto "+ (item.width?item.width:" w-2/5")}>
                    <div className={"text-sm  leading-5 text-[#353B47] " + item.nameClassName}>{item.name}</div>
                    {!item.noValue&&<div className={"text-sm leading-5 text-[#1E2532]"}>{item.value || <NA/>}</div>}
                </div>
            )}
        </div>
  )
}

export default Academics