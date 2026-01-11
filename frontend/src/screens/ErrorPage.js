import React from "react";
import { Helmet } from "react-helmet";
import { useSearchParams } from "react-router-dom";

const ErrorPage = (props) => {
  const [searchParams] = useSearchParams();
  const errorMessage = searchParams.get("message");
  return (
    <div className="w-full h-screen flex items-center justify-center bg-[#EEF1F4]">
      <Helmet>
        <title>Error | Placement Portal</title>
      </Helmet>
      <div className="text-center border-2 max-w-[800px] p-4 md:p-16 border-slate-700 rounded-lg bg-white shadow-md">
        <p className="text-xl my-5 font-semibold">
          {errorMessage ||
            props.text ||
            "Something went wrong.Please refresh or contact placement@iitg.ac.in"}
        </p>
      </div>
    </div>
  );
};

export default ErrorPage;
