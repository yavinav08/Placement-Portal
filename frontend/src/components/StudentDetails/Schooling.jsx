import React from 'react'
import NA from '../global/NA'

function Schooling({student}) {
    // console.log(student);
   const data = [
    {
      name:"Class 10th",
      nameClassName:"text-lg text-gray-900 font-bold",
      noValue:true
    },
     {
      name:"Class 12th",
      nameClassName:"text-lg text-gray-900 font-bold",
      noValue:true
    },
    {
        name:"Percentage",
        value:student?.schooling?.x_percentage,
    },
    {
        name:"Percentage",
        value:student?.schooling?.xii_percentage,
    },
    {
        name:"Pass Year",
        value:student?.schooling?.x_pass_year,
    },
    {
        name:"Pass Year",
        value:student?.schooling?.xii_pass_year,
    },
    {
        name:"Examination Medium",
        value:student?.schooling?.x_exam_medium,
    },
     {
        name:"Examination Medium",
        value:student?.schooling?.xii_exam_medium,
    },
     {
        name:"Examination Board",
        value:student?.schooling?.x_board,
    },
    {
        name:"Examination Board",
        value:student?.schooling?.xii_exam_board,
    },
    {
      name:"Other Information",
      nameClassName:"text-lg text-gray-900 font-bold",
      width:"w-full",
      noValue:true
    },
    {
        name:"Gap in Study",
        value:student?.schooling?.gap,
        width:"w-full"
    },
    {
        name:"Reason in Gap",
        value:student?.schooling?.reason_gap,
        widht:"w-full"
    },
]
  return (
  <div className="flex flex-wrap p-3 mt-2">
            {data.map((item, index) =>
                <div className={"py-4 min-w-[200px] overflow-auto "+ (item.width?item.width:" w-2/5")}>
                    <div className={"text-sm  leading-5 text-[#353B47] " + item.nameClassName}>{item.name}</div>
                    {!item.noValue&&<div className={"text-sm leading-5 text-[#1E2532] " + item.valueClassname}>{item.value || <NA/>}</div>}
                </div>
            )}
        </div>
  )
}

export default Schooling