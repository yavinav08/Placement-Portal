import React from "react";
import { Link } from "react-router-dom";
import { ReactComponent as BlackProfile } from '../../../../../assets/BlackProfile.svg'
import { ReactComponent as Degree } from '../../../../../assets/Degree.svg'
import { ReactComponent as Email } from '../../../../../assets/Email.svg'
import { ReactComponent as Tag } from '../../../../../assets/Tag.svg'
import { useSelector } from "react-redux";
export const MyProfile = () => {
    const authData = useSelector(state => state.authData.authData)
    return (
        <div className='min-h-[250px] bg-white flex-grow h-full px-6 py-6 flex justify-between flex-col'>
            <div>
                <div className='flex justify-start items-center'>
                    <div className='flex justify-start items-center'>
                        <BlackProfile />
                    </div>
                    <div className='flex items-end pl-2'>
                        <p className='text-[#494D57]'>My Profile</p>
                        <p className='text-xs text-[#107C10] pb-1 pl-1'>100% complete</p>
                    </div>
                </div>
                <div className='py-[8%] text-[28px] text-[#1E2532]'>
                    {authData?.name}
                </div>
                <div className='text-[#1E2532] text-sm flex gap-1 flex-col'>
                    <div className='flex items-center'>
                        <Degree />
                        <p className='pl-2'>{authData?.degree || "BTech"}</p>
                    </div>
                    {authData && authData.branch &&
                        <div className='flex items-center'>
                            <Tag />
                            <p className='pl-2'>{authData?.branch}</p>
                        </div>}
                    <div className='flex items-center'>
                        <Email />
                        <p className='pl-2'>{authData?.email}</p>
                    </div>
                </div>
            </div>
            <div className='flex justify-end items-end text-xs text-[#2164E8] cursor-pointer hover:underline'>
                <p><Link to="profile/basic-information">Edit profile</Link></p>
            </div>
        </div>
    );
}