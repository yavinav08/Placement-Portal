import InnerHtml from "../global/InnerHtml";
import { BACKEND_API } from "../../api/index";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import showToast, { showError } from "../../utils/showToast";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet";

const CompanyDetailsHome = () => {
  const [company, setCompany] = useState();
  const params = useParams();

  const getData = () => {
    let url;
    if (params && params.id) {
      url = `${BACKEND_API}/company/get-company/${params.id}`;
    } else {
      url = `${BACKEND_API}/auth/profile/`;
    }

    axios
      .get(url, {
        withCredentials: true,
      })
      .then((response) => {
        const data = response.data;
        setCompany(data.data);
        showToast({
          type:"success",
          msg:"Company profile fetched"
      })
    })
      .catch((error) => {
        showError(error);
      });
  };

  useEffect(() => {
    getData();
  }, []);

  // console.log(company);

  const data = [
    {
      name: "Account Username",
      value: company?.email,
    },
    {
      name: "Company Name",
      value: company?.company_name,
    },
    {
      name: "Website",
      value: company?.website_url,
    },
    {
      name: "Organization Type",
      value: company?.organization_type,
    },
    {
      name: "Description",
      value: (
        <>
          {company?.company_desc_path ? (
            <a
              target="_blank"
              rel="noreferrer"
              className="text-blue-600"
              href={company?.company_desc_path}
            >
              Download
            </a>
          ) : (
            <InnerHtml html={company?.company_desc} />
          )}
        </>
      ),
    },
    {
      name: "Postal Address",
      value: company?.postal_address,
    },
    {
      name: "Industry Sector",
      value: company?.industry_sec,
    },
  ];

  const POC1 = [
    {
      name: "Full Name",
      value: company?.first_point?.full_name,
    },
    {
      name: "Email",
      value: company?.first_point?.email,
    },
    {
      name: "Contact",
      value: company?.first_point?.contact,
    },
  ];

  const POC2 = [
    {
      name: "Full Name",
      value: company?.second_point?.full_name,
    },
    {
      name: "Email",
      value: company?.second_point?.email,
    },
    {
      name: "Contact",
      value: company?.second_point?.contact,
    },
  ];
  return (
    <div className="p-6  ">
      <Helmet>
        <title>Company Details | Placement Portal</title>
      </Helmet>
      <div
        className="p-2 px-4 bg-white"
        style={{
          boxShadow:
            "0px 0.3px 0.9px rgba(27, 33, 45, 0.1), 0px 1.6px 3.6px rgba(27, 33, 45, 0.13)",
        }}
      >
        <div className="flex flex-col  justify-between w-full px-2 break-words">
          <h1 className="text-[32px] my-2 font-[600]">
            {company?.company_name}
          </h1>
          <div className=" break-words text-blue-700">If you find any data shown above
            wrong, send your query at{" "}
            <a href="mailto:placement@iitg.ac.in" className="break-words text-blue-700 cursor-pointer">
              placement@iitg.ac.in
            </a></div>
        </div>
        <div className="px-2 pt-4 font-bold">Company Information</div>
        <div className="flex flex-wrap gap-2 px-3 mt-2">
            {data.map((item, index) =>
                <div className='w-1/4 py-4 min-w-[200px] overflow-auto '>
                    <div className="text-sm font-normal leading-5 text-[#353B47]">{item.name}</div>
                    <div className="text-sm font-normal leading-5 text-[#1E2532]">{item.value}</div>
                </div>
            )}
        </div>
        <div className="px-2 pt-4 font-bold"> 1st POC </div>
        <div className="flex flex-wrap gap-2 px-3 mt-2">
            {POC1.map((item, index) =>
                <div className='w-1/4 py-4 min-w-[200px] overflow-auto '>
                    <div className="text-sm font-normal leading-5 text-[#353B47]">{item.name}</div>
                    <div className="text-sm font-normal leading-5 text-[#1E2532]">{item.value}</div>
                </div>
            )}
        </div>
        <div className="px-2 pt-4 font-bold"> 2nd POC </div>
        <div className="flex flex-wrap gap-2 px-3 mt-2">
            {POC2.map((item, index) =>
                <div className='w-1/4 py-4 min-w-[200px] overflow-auto '>
                    <div className="text-sm font-normal leading-5 text-[#353B47]">{item.name}</div>
                    <div className="text-sm font-normal leading-5 text-[#1E2532]">{item.value}</div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default CompanyDetailsHome;
