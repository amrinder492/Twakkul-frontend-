import React from "react";

const page = () => {
  const customers = [
    {
      id: "1",
      customer: "Dr Ahmed Mahmood",
      country: "Germany",
      type: "INDV",
      status: "Inactive",
      Investment: "AED 000,000,000",
      CLV: "AED 000,000,000",
    },
    {
      id: "2",
      customer: "Dr Ahmed Mahmood",
      country: "Germany",
      type: "INDV",
      status: "Inactive",
      Investment: "AED 000,000,000",
      CLV: "AED 000,000,000",
    },
    {
      id: "3",
      customer: "Dr Ahmed Mahmood",
      country: "Germany",
      type: "INDV",
      status: "Inactive",
      Investment: "AED 000,000,000",
      CLV: "AED 000,000,000",
    },
    {
      id: "4",
      customer: "Dr Ahmed Mahmood",
      country: "Germany",
      type: "INDV",
      status: "Inactive",
      Investment: "AED 000,000,000",
      CLV: "AED 000,000,000",
    },
    {
      id: "5",
      customer: "Dr Ahmed Mahmood",
      country: "Germany",
      type: "INDV",
      status: "Inactive",
      Investment: "AED 000,000,000",
      CLV: "AED 000,000,000",
    },
    {
      id: "6",
      customer: "Dr Ahmed Mahmood",
      country: "Germany",
      type: "INDV",
      status: "Inactive",
      Investment: "AED 000,000,000",
      CLV: "AED 000,000,000",
    },
    {
      id: "7",
      customer: "Dr Ahmed Mahmood",
      country: "Germany",
      type: "INDV",
      status: "Inactive",
      Investment: "AED 000,000,000",
      CLV: "AED 000,000,000",
    },
    {
      id: "8",
      customer: "Dr Ahmed Mahmood",
      country: "Germany",
      type: "INDV",
      status: "Inactive",
      Investment: "AED 000,000,000",
      CLV: "AED 000,000,000",
    },
    {
      id: "9",
      customer: "Dr Ahmed Mahmood",
      country: "Germany",
      type: "INDV",
      status: "Inactive",
      Investment: "AED 000,000,000",
      CLV: "AED 000,000,000",
    },
    {
      id: "10",
      customer: "Dr Ahmed Mahmood",
      country: "Germany",
      type: "INDV",
      status: "Inactive",
      Investment: "AED 000,000,000",
      CLV: "AED 000,000,000",
    },
    {
      id: "11",
      customer: "Dr Ahmed Mahmood",
      country: "Germany",
      type: "INDV",
      status: "Inactive",
      Investment: "AED 000,000,000",
      CLV: "AED 000,000,000",
    },
    {
      id: "12",
      customer: "Dr Ahmed Mahmood",
      country: "Germany",
      type: "INDV",
      status: "Inactive",
      Investment: "AED 000,000,000",
      CLV: "AED 000,000,000",
    },
  ];
  return (
    <div className="flex flex-col w-full h-auto px-[24px] pt-[24px] pb-[20px] gap-[8px] rounded-[4px] border border-[#E6E6E6] bg-[#FFFFFF]">
      <div className="flex flex-col w-full pt-[16px] gap-[8px]">
        <span className=" font-PenumbraSansStd text-[18px] leading-[21px] tracking-[5%] align-bottom text-[#01407E]">
          Customers
        </span>
        <div className="w-full border border-[#D8DCE0]"></div>
      </div>

      <div className="w-full overflow-x-auto no-scrollbar">
      <table className="flex flex-col gap-1 w-full min-w-[922px]">
        <thead>
          {/* !Pending data order should be reversed when we click on polygon (triangle) icon */}
          <tr className="flex justify-between items-center bg-[#01407E] px-[12px] py-2">
            <th className="flex items-center w-[192px] h-[24px] gap-2">
              <img
                src="/icons/tick-square.svg"
                alt="tick"
                className="w-[20px] h-[20px] my-[2px]"
              />
              <div className="flex gap-1 items-center">
              <img
                src="/icons/polygon.svg"
                alt="triangle"
                className="w-[10px] h-[9px]"
              />
              <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                Customer
              </span>
              </div>
            </th>

            <th className="flex items-center w-[160px] h-[24px] gap-[4px]">
              <img
                src="/icons/polygon.svg"
                alt="triangle"
                className="w-[10px] h-[9px]"
              />
              <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                Country
              </span>
            </th>

            <th className="flex items-center w-[44px] h-[24px] gap-[4px]">
              <img
                src="/icons/polygon.svg"
                alt="triangle"
                className="w-[10px] h-[9px]"
              />
              <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                Type
              </span>
            </th>

            <th className="flex items-center w-[64px] h-[24px] gap-[4px]">
              <img
                src="/icons/polygon.svg"
                alt="triangle"
                className="w-[10px] h-[9px]"
              />
              <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                Status
              </span>
            </th>

            <th className="flex items-center w-[108px] h-[24px] gap-[4px]">
              <img
                src="/icons/polygon.svg"
                alt="triangle"
                className="w-[10px] h-[9px]"
              />
              <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                Investment
              </span>
            </th>

            <th className="flex items-center w-[108px] h-[24px] gap-[4px]">
              <img
                src="/icons/polygon.svg"
                alt="triangle"
                className="w-[10px] h-[9px]"
              />
              <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                CLV
              </span>
            </th>

            <th className="w-[7px] h-[12px]">
              <img
                src="/icons/rightArrowBlue.svg"
                alt="right arrow"
                className="w-[7px] h-[12px]"
              />
            </th>
          </tr>
        </thead>

        <tbody className="flex flex-col gap-1">
          {customers.map((value) => {
            return (
              <React.Fragment key={value.id}>
                <tr className="flex justify-between items-center px-[12px] py-[6px] hover:bg-[#F4F3EF]">
                  <td className="flex items-center justify-start w-[192px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                    <img
                      src="/icons/tick-square-black.svg"
                      alt="tick"
                      className="w-[20px] h-[20px]"
                    />
                    {value.customer}
                  </td>
                  <td className="flex items-center justify-start w-[160px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                    {value.country}
                  </td>
                  <td className="flex items-center justify-start w-[44px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                    {value.type}
                  </td>
                  <td className="flex items-center justify-start w-[64px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                    {value.status}
                  </td>
                  <td className=" whitespace-nowrap flex justify-start items-center w-[108px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                    {value.Investment}
                  </td>
                  <td className=" whitespace-nowrap flex justify-start items-center w-[108px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                    {value.CLV}
                  </td>
                  <td className="w-[7px] h-[12px]">
                    <img
                      src="/icons/rightArrowBlue.svg"
                      alt="right arrow"
                      className="w-[7px] h-[12px]"
                    />
                  </td>
                </tr>
                <tr className="flex border-b border-[#E6E6E6]"></tr>
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
      </div>
    </div>
  );
};

export default page;
