import React from 'react'
import NA from '../global/NA'
import moment from "moment";

function ApprovalStatus({job}) {
  const data = [
        {
            name: "Approval Status",
            value: job?.status === "Approved" ? job?.status : "Not Approved"
        },
       {
            name: "Created At",
            value: moment.utc(job?.createdAt).format("DD/MM/YYYY")
        },
        {
            name: "Closing Date",
            value: job?.application_deadline ? moment.utc(job?.application_deadline).add({hours: 5, minutes:30}).format("DD/MM/YYYY h:mm a") : <NA/>
        },
        {
            name: "Test Date",
            value: job?.testDate ? moment.utc(job?.testDate).add({hours: 5, minutes:30}).format("DD/MM/YYYY h:mm a") : <NA/>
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

export default ApprovalStatus