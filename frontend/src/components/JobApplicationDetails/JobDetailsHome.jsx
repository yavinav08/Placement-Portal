import InnerHtml from '../global/InnerHtml';
import {BACKEND_API} from "../../api/index"
import NA from '../global/NA';
import moment from "moment";
import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { da } from 'date-fns/locale';

const JobDetailHome = ({job}) => {
    const authData = useSelector(state=>state.authData.authData)

    const formatDate = (date) => {
        if(!date) return " ";
        date = new Date(date);
        return date.getDate() + "/" + (date.getMonth() + 1) + "/" + date.getFullYear();
    }

    const [expectedNumber, setExpectedNumber] = useState(1);

    useEffect(()=>{
        if(job){
            setExpectedNumber(job?.num_openings)
        }
    }
    ,[job])

    const data = [
        {
            name: "Designation",
            value: job?.job_designation
        },  
        {
            name: "Approval Status",
            value: job?.status === "Approved" ? job?.status : "Not Approved"
        },
        {
            name: "Description",
            value: <div className='min-w-[300px] w-3/4'>
            {
                job?.job_description_file ? <a target="_blank" rel="noreferrer" className='text-blue-600'
                 href={`${job?.job_description_file}`}>Download</a>
                 :<InnerHtml html={job?.job_description}/>
            }
            </div>,
            width:job?.job_description_file?"w-2/5":"w-full"
        },
        {
            name: "Place of Posting",
            value: job?.place_of_posting
        },
        {
            name: "Date of Joining",
            value: formatDate(job?.data_of_joining)
        },
        {
            name: "Created At",
            value: moment.utc(job?.createdAt).format("DD/MM/YYYY")
        },
        {
            name: "Closing Date",
            value: job?.application_deadline ? moment.utc(job?.application_deadline).add({hours: 5, minutes:30}).format("DD/MM/YYYY h:mm a") : <NA/>
        }
    ];

    if(authData.role!=="student"){
        data.push({
            name: "Expected Number of Recruitements from IIT Guwahati",
            //value: job?.num_openings
            value: expectedNumber
        })
        // console.log("Job",job)
    }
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

export default JobDetailHome