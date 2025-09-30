import React from "react";

const page = () => {
  const suppliers = [
    {
      id: "1",
      name: "Contact Name",
      company: "Company Name",
      phone: "+971 5045452842",
      email: "Something@something-hypen.com",
      payables: "AED 000,000,000",
    },
    {
      id: "2",
      name: "Contact Name",
      company: "Company Name",
      phone: "+971 5045452842",
      email: "Something@something-hypen.com",
      payables: "AED 000,000,000",
    },
    {
      id: "3",
      name: "Contact Name",
      company: "Company Name",
      phone: "+971 5045452842",
      email: "Something@something-hypen.com",
      payables: "AED 000,000,000",
    },
    {
      id: "4",
      name: "Contact Name",
      company: "Company Name",
      phone: "+971 5045452842",
      email: "Something@something-hypen.com",
      payables: "AED 000,000,000",
    },
    {
      id: "5",
      name: "Contact Name",
      company: "Company Name",
      phone: "+971 5045452842",
      email: "Something@something-hypen.com",
      payables: "AED 000,000,000",
    },
    {
      id: "6",
      name: "Contact Name",
      company: "Company Name",
      phone: "+971 5045452842",
      email: "Something@something-hypen.com",
      payables: "AED 000,000,000",
    },
    {
      id: "7",
      name: "Contact Name",
      company: "Company Name",
      phone: "+971 5045452842",
      email: "Something@something-hypen.com",
      payables: "AED 000,000,000",
    },
    {
      id: "8",
      name: "Contact Name",
      company: "Company Name",
      phone: "+971 5045452842",
      email: "Something@something-hypen.com",
      payables: "AED 000,000,000",
    },
    {
      id: "9",
      name: "Contact Name",
      company: "Company Name",
      phone: "+971 5045452842",
      email: "Something@something-hypen.com",
      payables: "AED 000,000,000",
    },
  ];

  return (
    <div className="flex flex-col w-full h-auto px-[24px] pt-[24px] pb-[20px] rounded-[4px] gap-[8px] border border-[#E6E6E6] bg-[#FFFFFF]">
      <div className="flex flex-col w-full pt-[16px] gap-[8px]">
        <span className=" font-PenumbraSansStd h-2b text-[#01407E]">
          Suppliers
        </span>
        <div className="w-full border border-[#D8DCE0]"></div>
      </div>

      <div className="w-full overflow-x-auto no-scrollbar">
        <table className="flex flex-col gap-1 w-full min-w-[922px]">
          <thead>
            <tr className="flex justify-between items-center bg-[#01407E] px-[12px] py-2">
              <th className="flex items-center w-[200px] h-[24px] gap-2">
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
                    Contact Person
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
                  Company
                </span>
              </th>

              <th className="flex items-center w-[112px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Phone
                </span>
              </th>

              <th className="flex items-center w-[160px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Email
                </span>
              </th>

              <th className="flex items-center w-[108px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Payables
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
            {suppliers.map((value) => {
              return (
                <React.Fragment key={value.id}>
                  <tr className="flex justify-between items-center px-[12px] py-[6px] hover:bg-[#F4F3EF]">
                    <td className=" whitespace-nowrap flex items-center justify-start w-[200px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      <img
                        src="/icons/tick-square-black.svg"
                        alt="tick"
                        className="w-[20px] h-[20px]"
                      />
                      {value.name}
                    </td>
                    <td className="flex items-center justify-start w-[160px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.company}
                    </td>
                    <td className=" whitespace-nowrap flex items-center justify-start w-[112px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.phone}
                    </td>
                    <td className="whitespace-nowrap overflow-hidden flex items-center justify-start w-[160px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.email}
                    </td>
                    <td className=" whitespace-nowrap flex justify-start items-center w-[108px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.payables}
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
