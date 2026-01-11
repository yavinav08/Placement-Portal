import React, { useEffect,useState } from "react";
import { Link } from "react-router-dom";
import { ReactComponent as Money } from '../../../../../assets/Money.svg'
import { useSelector } from "react-redux";
import axios from "axios";
import {BACKEND_API} from "../../../../../api";
export const CurrentSlot = () => {
    const [currentSlot, setCurrentSlot] = useState({});
    const fetchData = async () => {
        try {
          const response = await axios.get(`${BACKEND_API}/slotspot/current`); // Replace '/slots' with API endpoint
          const fetchedSlot = response.data.data;
          setCurrentSlot(fetchedSlot);
        } catch (error) {
          console.error('Error fetching slots:');
        }
      };
    useEffect(() => {
        fetchData();
      }, []);
    return (
        <div className='min-h-[300px] max-w-[500px] bg-white flex-grow h-full p-6 flex flex-col justify-between'>
            <div className='flex justify-start items-center'>
                <Money />
                <p className='pl-3 text-[#353B47] font-semibold'>Current Slot/Spot</p>
            </div>
            <div className='flex justify-center items-center flex-col'>
                <p className="text-[32px]" style={{ color: "#107C10" }}>{currentSlot.name}</p>
            </div>
            <div className='flex items-end justify-end'>
                <p className='text-xs text-[#2164E8] cursor-pointer hover:underline'><Link to="job-application">View Opportunities</Link></p>
            </div>
        </div>
    )
}