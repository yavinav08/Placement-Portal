import React from 'react'
import NA from '../global/NA'

function Address({student}) {
  const data = [
       {
      name:"Address",
      nameClassName:"text-lg text-gray-900 font-bold",
      noValue:true,
      width:"w-full"
    },
    {
        name:"Area/Street/Village/Town",
        value:student?.address,
         width:"w-full",
    },
     {
        name:"Flat No",
        value:student?.flat_no,
    },
    {
        name:"City",
        value:student?.city
    },
    {
        name:"State",
        value:student?.state
    },
    {
        name:"Pincode",
        value:student?.pincode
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

export default Address