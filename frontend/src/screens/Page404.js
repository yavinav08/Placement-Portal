import React from "react";
import { Helmet } from "react-helmet";

const Page404 = () => {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <Helmet>
        <title>Not Found | Placement Portal</title>
      </Helmet>
      <p className="font-semibold text-2xl">Page Not Found !!</p>
    </div>
  );
};

export default Page404;
