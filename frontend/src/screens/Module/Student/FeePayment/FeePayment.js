import moment from "moment";
import React from "react";
import { Helmet } from "react-helmet";
import { useSelector } from "react-redux";

const FeePayment = () => {
  const authData = useSelector((state) => state.authData.authData);
  return (
    <>
      <Helmet>
        <title>Fee Payment | Placement Portal</title>
      </Helmet>
      <div className="flex flex-col p-6">
        <div className="flex flex-row items-stretch ">
          <div className="self-center font-semibold text-3xl">Fee Payment</div>
        </div>
        <div className="flex flex-col h-screen ">
          <div className="grid grid-flow-col gap-4 items-stretch h-24 mt-8 bg-white">
            <div className="flex flex-col self-center ml-6">
              <div className="text-[#BCBEC2] font-semibold text-lg">
                Yet to upload
              </div>
              <div className="font-semibold text-xl">
                ₹{authData?.fee_remaining || 2000}
              </div>
            </div>
            <div className="flex flex-col place-self-center ">
              <div className="text-[#BCBEC2] font-semibold text-lg">
                Payment deadline
              </div>
              <div className="font-semibold text-xl">
                {moment
                  .utc(authData?.deadlines?.resume_deadline)
                  .format("DD/MM/YYYY")}
              </div>
            </div>
            <div className="flex flex-col place-self-center ">
              <div className="text-[#BCBEC2] font-semibold text-lg">
                Payment status
              </div>
              <div
                className={
                  `font-semibold text-xl ` +
                  (authData?.fee_paid ? "text-green-600" : "text-red-600")
                }
              >
                {authData?.fee_paid ? "Paid" : "Unpaid"}
              </div>
            </div>
            <div className="flex flex-col place-self-center">
              {!authData?.fee_paid && (
                <button className="box-border h-10 w-64  bg-[#2164E8] rounded">
                  <div
                    className="text-white text-lg font-semibold"
                    onClick={() => {
                      window.open("https://online.iitg.ac.in/epay/index.jsp?reason=null");
                    }}
                  >
                    Go to payment portal
                  </div>
                </button>
              )}
            </div>
          </div>
          <div className="flex flex-col mt-8 bg-white py-2 pr-4 pt-4 pb-6">
            <div className="flex flex-row ml-6 items-stretch mb-2">
              <div className="self-center font-semibold text-lg">Note</div>
            </div>
            <div className="px-4">
              <ul className="ml-6">
                <li>
                  <div className="font-normal text-lg self-center">
                    The payment for participating in the Placement process is to
                    be done through IITG Epay payment portal.
                  </div>
                </li>
                <li>
                  <div className="font-normal text-lg self-center">
                    If your payment status isn’t updated on the Placement Portal
                    after you’ve made your payment, please remain patient. If it
                    still doesn’t get updated after 1-2 days, you can contact us
                    <a href="mailto:placement@iitg.ac.in">here</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FeePayment;
