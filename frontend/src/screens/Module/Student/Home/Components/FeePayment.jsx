import React from "react";
import { Link } from "react-router-dom";
import { ReactComponent as Money } from '../../../../../assets/Money.svg'
import { useSelector } from "react-redux";
export const FeePayment = () => {
    const authData = useSelector(state => state.authData.authData)
    return (
        <div className='min-h-[300px] max-w-[500px] bg-white flex-grow h-full p-6 flex flex-col justify-between'>
            <div className='flex justify-start items-center'>
                <Money />
                <p className='pl-3 text-[#353B47] font-semibold'>Fee Payment</p>
            </div>
            <div className='flex justify-center items-center flex-col'>
                <p className="text-[32px]" style={{ color: `${authData.fee_paid ? "#107C10" : "#D83B01"}` }}>{authData?.fee_paid ? "Paid" : "Unpaid"}</p>
                <p className='text-[18px] text-[#8D9096]'>₹{authData.fee_remaining || 2000}</p>
            </div>
            <div className='flex items-end justify-end'>
                <p className='text-xs text-[#2164E8] cursor-pointer hover:underline'><Link to="fee-payment">View details</Link></p>
            </div>
        </div>
    )
}