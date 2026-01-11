import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ReactComponent as Preference } from '../../../../../assets/Preference.svg'

export const PreferenceList = () => {
    const preferenceList = useSelector((state) => state.student.preferenceList);
    const isPreferenceListLoading = useSelector(state => state.student.isPreferenceListLoading);
    // console.log("Preference List",preferenceList);
    return (
        <div className='min-h-[300px] max-w-[600px] bg-white flex-grow h-full p-6 flex flex-col justify-between'>
            <div className='flex justify-start items-center mb-[9%]'>
                <Preference />
                <p className='pl-3 text-[#353B47] font-semibold'>My Preference List</p>
            </div>
            <div className='flex flex-col gap-2 w-full h-full justify-start mb-[13%] text-sm'>
                {preferenceList.map((job, index) => {
                    if (index <= 2) {
                        return <div key={job._id} className='bg-[#EFF6FC] px-2 h-10  flex justify-between items-center'>
                            <p>{index + 1}. {job.company.company_name}</p>
                        </div>
                    }
                })}
            </div>
            <div className='flex items-end justify-end'>
                <Link className='text-[#2164E8] text-xs cursor-pointer cursor-pointer hover:underline' to="preferences">View all Preferences</Link>
            </div>
        </div>
    );
}