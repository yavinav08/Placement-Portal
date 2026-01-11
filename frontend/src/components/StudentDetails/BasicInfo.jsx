import React from 'react'
import NA from '../global/NA'
import { useDispatch, useSelector } from "react-redux";
function BasicInfo({student}) {
    const authData = useSelector((state) => state.authData.authData);
    // console.log(student)
    const data = [{
        name:"Name",
        width:"w-full",
        value:student?.name,
        valueClassName:"text-lg font-semibold"
    },
    {
        name:"Webmail",
        value:student?.email
    },
    {
        name:"Roll Number",
        value:student?.roll_number
    },
    {
        name:"Alternate Email",
        value:student?.alt_email
    },
    {
        name:"Mobile(Campus)",
        value:student?.mobile_campus
    },
    {
        name:"Linkedin",
        value:student?.linkedin_url
    },
    {
        name:"Alternate Mobile (Campus)",
        value:student?.mobile_campus_alt
    },
    {
        name:"Nationality",
        value:student?.nationality
    },
    {
        name:"Mobile (Home)",
        value:student?.mobile_home
    },
    {
        name:"Hostel",
        value:student?.hostel
    },
    {
        name:"Physical Disability",
        value:student?.disability
    },
    {
        name:"Room No",
        value:student?.room_number
    },
    {
        name:"Gender",
        value:student?.gender
    },
    ]

    if(authData.role==="coordinator"){
        data.push({
        name:"Category",
        value:student?.category
        })
    }
  return (
  <div className="flex flex-wrap p-3 mt-2">
            {data.map((item, index) =>
                <div className={"py-4 min-w-[200px] overflow-auto "+ (item.width?item.width:" w-2/5")}>
                    <div className={"text-sm  leading-5 text-[#353B47] " + item.nameClassName}>{item.name}</div>
                    <div className={"text-sm leading-5 text-[#1E2532] " + item.valueClassname}>{item.value || <NA/>}</div>
                </div>
            )}
        </div>
  )
}

export default BasicInfo