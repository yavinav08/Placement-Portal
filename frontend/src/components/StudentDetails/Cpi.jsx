import React from "react";
import NA from "../global/NA";

function Cpi({ student }) {
  let data = Object.entries(student?.semester_wise_spi || {}).map(
    (el, idx) => ({
      name: `Sem ${idx + 1} SPI`,
      value: el[1],
      width: "w-full",
    })
  );
  data = [
    {
      name: "CPI Info",
      nameClassName: "text-lg text-gray-900 font-bold",
      noValue: true,
      width: "w-full",
    },
    {
      name: "Major CPI",
      value: student?.major_cpi,
    },
    // {
    //   name: "Minor CPI",
    //   value: student?.minor_cpi,
    // },
    {
      name: "Semester wise SPI info",
      nameClassName: "text-lg text-gray-900 font-bold",
      noValue: true,
      width: "w-full",
    },
    ...data,
  ];
  return (
    <div className="flex flex-wrap p-3 mt-2">
      {data.map((item, index) => (
        <div
          className={
            "py-4 min-w-[200px] " + (item.width ? item.width : " w-2/5")
          }
        >
          <div
            className={
              "text-sm  leading-5 text-[#353B47] " + item.nameClassName
            }
          >
            {item.name}
          </div>
          {!item.noValue && (
            <div
              className={
                "text-sm leading-5 text-[#1E2532] " + item.valueClassname
              }
            >
              {item.value || <NA />}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Cpi;
