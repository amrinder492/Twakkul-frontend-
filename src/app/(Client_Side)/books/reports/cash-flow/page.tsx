import React from "react";

const data = [
  {
    id: "1",
    date: "",
    property: "",
    category: "",
    debit: "",
    credit: "",
    balanceDb: "",
    balanceCr: "",
  },
  {
    id: "2",
    date: "",
    property: "",
    category: "",
    debit: "",
    credit: "",
    balanceDb: "",
    balanceCr: "",
  },
  {
    id: "3",
    date: "",
    property: "",
    category: "",
    debit: "",
    credit: "",
    balanceDb: "",
    balanceCr: "",
  },
  {
    id: "4",
    date: "",
    property: "",
    category: "",
    debit: "",
    credit: "",
    balanceDb: "",
    balanceCr: "",
  },
  {
    id: "5",
    date: "",
    property: "",
    category: "",
    debit: "",
    credit: "",
    balanceDb: "",
    balanceCr: "",
  },
  {
    id: "6",
    date: "",
    property: "",
    category: "",
    debit: "",
    credit: "",
    balanceDb: "",
    balanceCr: "",
  },
];

const page = () => {
  return (
    <div className="flex flex-col w-full h-auto px-[24px] pt-[24px] pb-[20px] rounded-[4px] gap-[8px] border border-[#E6E6E6] bg-[#FFFFFF]">
      <div className="flex flex-col w-full pt-[12px] gap-[4px]">
        <div className="flex w-full justify-between items-center">
          <span className=" font-PenumbraSansStd h-2b text-[#01407E]">
            Cash Flow
          </span>
          <span className=" font-SeoulNamsan web-h-3 text-[#0A0A0A]">
            All Properties
          </span>
          <span className=" font-SeoulNamsan web-b-3 text-[#01407E]">
            Last 365 Days
          </span>
        </div>
        <div className="w-full border border-[#D8DCE0]"></div>
      </div>

      <table className="flex flex-col  w-full">
        <thead>
          <tr className="flex justify-between items-center bg-[#01407E] px-[12px] py-[8px] h-[40px]">
            <th className="flex items-center w-[88px] h-[24px] gap-2">
              <img
                src="/icons/tick-square.svg"
                alt="tick"
                className="w-[20px] h-[20px]"
              />
              <div className="flex gap-1 items-center">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 text-white">
                  Date
                </span>
              </div>
            </th>

            <th className="flex items-center w-[88px] h-[24px] gap-[4px]">
              <img
                src="/icons/polygon.svg"
                alt="triangle"
                className="w-[10px] h-[9px]"
              />
              <span className="font-PenumbraSansStd link-1 text-white">
                Property
              </span>
            </th>

            <th className="flex items-center w-[140px] h-[24px] gap-[4px]">
              <img
                src="/icons/polygon.svg"
                alt="triangle"
                className="w-[10px] h-[9px]"
              />
              <span className="font-PenumbraSansStd link-1 text-white">
                Category/Type
              </span>
            </th>

            <th className="flex items-center w-[108px] h-[24px] gap-[4px]">
              <img
                src="/icons/polygon.svg"
                alt="triangle"
                className="w-[10px] h-[9px]"
              />
              <span className="font-PenumbraSansStd link-1 text-white">
                Debit
              </span>
            </th>

            <th className="flex items-center w-[108px] h-[24px] gap-[4px]">
              <img
                src="/icons/polygon.svg"
                alt="triangle"
                className="w-[10px] h-[9px]"
              />
              <span className="font-PenumbraSansStd link-1 text-white">
                Credit
              </span>
            </th>

            <th className="flex items-center w-[124px] h-[24px] gap-[4px]">
              <img
                src="/icons/polygon.svg"
                alt="triangle"
                className="w-[10px] h-[9px]"
              />
              <span className="font-PenumbraSansStd link-1 text-white">
                Balance DB
              </span>
            </th>

            <th className="flex items-center w-[124px] h-[24px] gap-[4px]">
              <img
                src="/icons/polygon.svg"
                alt="triangle"
                className="w-[10px] h-[9px]"
              />
              <span className="font-PenumbraSansStd link-1 text-white">
                Balance CR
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

        <tbody className="flex flex-col gap-[4px]">
          {data.map((value) => {
            return (
              <React.Fragment key={value.id}>
                <tr className="flex justify-between items-center px-[12px] py-[8px] border-b border-[#E6E6E6]">
                  <td className=" whitespace-nowrap flex items-center justify-start w-[88px] h-[24px] gap-[8px] font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#0A0A0A]">
                    {value.date}
                  </td>
                  <td className=" whitespace-nowrap flex items-center justify-start w-[88px] h-[24px] gap-[8px] font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#0A0A0A]">
                    {value.property}
                  </td>
                  <td className=" whitespace-nowrap flex items-center justify-start w-[140px] h-[24px] gap-[8px] font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#0A0A0A]">
                    {value.category}
                  </td>
                  <td className="whitespace-nowrap flex items-center justify-start w-[108px] h-[24px] gap-[8px] font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#0A0A0A]">
                    {value.debit}
                  </td>
                  <td className=" whitespace-nowrap flex justify-start items-center w-[108px] h-[24px] gap-[8px] font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#0A0A0A]">
                    {value.credit}
                  </td>
                  <td className=" whitespace-nowrap flex justify-start items-center w-[124px] h-[24px] gap-[8px] font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#0A0A0A]">
                    {value.balanceDb}
                  </td>
                  <td className=" whitespace-nowrap flex justify-start items-center w-[124px] h-[24px] gap-[8px] font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#0A0A0A]">
                    {value.balanceCr}
                  </td>
                  <td className="w-[7px] h-[12px]"></td>
                </tr>
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default page;
