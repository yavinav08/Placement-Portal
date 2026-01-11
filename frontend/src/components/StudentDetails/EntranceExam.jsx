import React from 'react'
import NA from '../global/NA'

function EntranceExam({student}) {
 const data = [
    {
      name:"Entrance Exam Info",
      nameClassName:"text-lg text-gray-900 font-bold",
      noValue:true,
      width:"w-full"
    },
    {
        name:"Entrance Exam",
        value:student?.entrance_examination,
    },
    {
        name:"Rank Category",
        value:student?.rank_category,
    },
    {
        name:"Category Rank",
        value:student?.jee_ma_gate_rank,
          width:"w-full"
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

export default EntranceExam