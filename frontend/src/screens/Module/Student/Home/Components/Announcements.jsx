import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ReactComponent as Speaker } from '../../../../../assets/Speaker.svg'
import { useSelector } from "react-redux";
import { AnnouncementItem } from "../../Announcements/AllAnnouncements";
export const Announcements = () => {
    const allAnnouncementsData = useSelector((state) => state.announcement.announcements);
    const isAnnouncementLoading = useSelector((state) => state.announcement.isAnnouncementLoading);
    const navigate = useNavigate();
    useEffect(() => {
        if (!isAnnouncementLoading) {

        }
    }, [isAnnouncementLoading])
    return (
        <div className='overflow-auto h-[300px] max-w-[700px] bg-white flex-grow h-full flex flex-col gap-2 px-6 py-4 justify-between'>
            <div className='flex items-center mb-[2.5%] mt-2'>
                <Speaker />
                <p className='pl-3 font-semibold text-base text-[#353B47]'>Latest Announcements</p>
            </div>
            <div className='flex flex-col gap-2 text-xs font-semibold text-[#353B47]'>
                {!isAnnouncementLoading && allAnnouncementsData.map((announcement, index) => {
                    if (index <= 1)
                        return (
                            <AnnouncementItem
                            key={announcement._id}
                            annoucementData={announcement}
                            disable={true}
                          />
                        )
                })}
            </div>
            <div className='flex justify-end items-end h-full'>
                <p className='text-[#2164E8] text-xs cursor-pointer cursor-pointer hover:underline'><Link to="announcements">View all announcements</Link></p>
            </div>
        </div>
    );
}