import React from "react";
import { Link } from "react-router-dom";
import { ReactComponent as Note } from '../../../../../assets/Note.svg'
import { useSelector } from "react-redux";
export const JobsApplied = () => {
    const authData = useSelector(state => state.authData.authData)
    return (
        <div className='min-h-[300px] max-w-[500px] bg-white mb-2 flex-grow h-full p-6 flex flex-col justify-start'>
            <div className='flex justify-start items-center mb-[9%]'>
                <Note />
                <p className='pl-3 text-[#353B47] font-semibold'>Jobs Applied</p>
            </div>
            <div className='grow flex justify-center items-center'>
                {/* Radial progress bar goes here */}
                <div
                    x-data="scrollProgress"
                    className="inline-flex items-center justify-center overflow-hidden rounded-full"
                >
                    <svg className="w-40 h-40">
                        <circle
                            className="text-[#E9E9EB]"
                            strokeWidth="8"
                            stroke="currentColor"
                            fill="transparent"
                            r="60"
                            cx="80"
                            cy="80"
                        />
                        <circle
                            className="text-[#113274]"
                            strokeWidth="8"
                            strokeDasharray={2 * Math.PI * 60}
                            strokeDashoffset={(((authData.max_profiles||55) - authData.jobs_applied?.length || 0) /(authData.max_profiles ||55)) * 2 * Math.PI * 60}
                            strokeLinecap="round"
                            stroke="currentColor"
                            fill="transparent"
                            r="60"
                            cx="80"
                            cy="80"
                        />
                        <foreignObject width="80" height="80" x="40" y="40">
                            <div className='flex flex-col justify-center items-center h-full'>
                                <div className='text-5xl text-[#353B47] font-semibold'>
                                    {authData.jobs_applied?.length || 0}
                                </div>
                                <div className='text-xs text-[#353B47] font-semibold'>
                                    out of {authData.max_profiles || 55}
                                </div>
                            </div>
                        </foreignObject>
                    </svg>
                </div>
            </div>
            <div className='flex items-end justify-end'>
                <p className='text-xs text-[#2164E8] cursor-pointer hover:underline'><Link to="job-application">Apply for more</Link></p>
            </div>
        </div>
    );
}