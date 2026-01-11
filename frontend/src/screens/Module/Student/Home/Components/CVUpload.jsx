import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ReactComponent as Tick } from '../../../../../assets/Tick.svg'
import { ReactComponent as Book } from '../../../../../assets/Book.svg'
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { useSelector } from "react-redux";
export const CVUpload = () => {
    const authData = useSelector(state => state.authData.authData)
    let count = 0;
    let status = [false, false, false];
    if (authData.cv) {
        if (authData.cv.tech) {
            count++;
            status[0] = true;
        }
        if (authData.cv.non_tech) {
            count++;
            status[1] = true;
        }
        if (authData.cv.core) {
            count++;
            status[2] = true;
        }
    }
    return (
        <div className='min-h-[300px] max-w-[500px] bg-white flex-grow h-full p-6 flex flex-col justify-between'>
            <div className=' flex justify-start items-center mb-[9%]'>
                <Book />
                <p className='pl-3 text-[#353B47] font-semibold'>CV Upload</p>
            </div>
            <div className='flex w-full'>
                <div className='flex flex-1 flex-col gap-4'>
                    <div className='flex'>
                        <div className='pt-[5px] pr-2'><Tick className={status[0] ? "visible" : "invisible"} /></div>
                        <div className='flex flex-col'>
                            <p className='text-sm text-[#1E2532]'>CV1</p>
                            <p className={`text-xs ${status[0] ? "text-[#8D9096]" : "text-[#BCBEC2]"}`}>{status[0] ? "Uploaded" : "Yet to upload"}</p>
                        </div>
                    </div>
                    <div className='flex'>
                        <div className='pt-[5px] pr-2'><Tick className={status[1] ? "visible" : "invisible"} /></div>
                        <div className='flex flex-col'>
                            <p className='text-sm text-[#1E2532]'>CV2</p>
                            <p className={`text-xs ${status[1] ? "text-[#8D9096]" : "text-[#BCBEC2]"}`}>{status[1] ? "Uploaded" : "Yet to upload"}</p>

                        </div>
                    </div>
                    <div className='flex'>
                        <div className='pt-[5px] pr-2'><Tick className={status[2] ? "visible" : "invisible"} /></div>
                        <div className='flex flex-col'>
                            <p className='text-sm text-[#1E2532]'>CV3</p>
                            <p className={`text-xs ${status[2] ? "text-[#8D9096]" : "text-[#BCBEC2]"}`}>{status[2] ? "Uploaded" : "Yet to upload"}</p>

                        </div>
                    </div>
                </div>
                <div className='h-40 w-full flex-1 flex flex-col justify-start items-center gap-2'>
                    <CircularProgressbar strokeWidth="5" value={`${(count / 3) * 100}`} text={`${count}`} styles={{
                        path: {
                            stroke: `#107C10`,
                        },
                        text: {
                            fill: `black`,
                            // fontSize: '2.625rem',
                        }
                    }} />
                    <p className='text-[10px] text-[#353B47]'>Uploaded</p>
                </div>
            </div>
            <div className='flex items-end justify-end'>
                <p className='text-xs text-[#2164E8] cursor-pointer hover:underline'><Link to="cv-upload">View uploaded CVs</Link></p>
            </div>
        </div>
    );
}