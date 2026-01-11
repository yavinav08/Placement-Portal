import React from 'react'
import { BACKEND_API } from '../../api'
import InnerHtml from '../global/InnerHtml'
import NA from '../global/NA'

function BondDetails({job}) {

  const data = [
  {
    name:"Bond Duration Years",
    value: job?.bond_details?.bond_duration_years || <NA/>
  },
  {
    name:"Bond Duration Months",
    value: job?.bond_details?.bond_duration_months || <NA/>
  },
   {
    name:"Bond Duration Details",
    value: job?.bond_details?.bond_details?<InnerHtml html={job?.bond_details?.bond_details}/>:<NA/>,
    width:"w-full"
   },
   {
     name:"Bond Document",
     value:<>
            {
                job?.bond_details?.bond_document ?
                 <a target="_blank" rel="noreferrer" 
                 className='text-blue-600' 
                 href={`${job?.bond_details?.bond_document}`}>Download</a>:
                 <NA/>
            }
            </>
   }
]
   return (
    <div className="flex flex-wrap p-3 mt-2">
            {data.map((item, index) =>
                <div className={"py-4 min-w-[200px] overflow-auto "+ (item.width?item.width:" w-2/5")}>
                    <div className={"text-sm font-normal leading-5 text-[#353B47] " + item.nameClassName}>{item.name}</div>
                    <div className={"text-sm font-normal leading-5 text-[#1E2532] " + item.valueClassname}>{item.value}</div>
                </div>
            )}
        </div>
  )
}

export default BondDetails