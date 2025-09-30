import React from "react";

const page = () => {
  const otherIncome = [
    {
      id: "1",
      date: "16 Feb 25",
      property: "AB 23456789",
      category: "Category",
      debit: "AED 000,000,000",
      credit: "AED 000,000,000",
      balanceDb: "AED 000,000,000",
      balanceCr: "AED 000,000,000",
    },
    {
      id: "2",
      date: "16 Feb 25",
      property: "AB 23456789",
      category: "Category",
      debit: "AED 000,000,000",
      credit: "AED 000,000,000",
      balanceDb: "AED 000,000,000",
      balanceCr: "AED 000,000,000",
    },
    {
      id: "3",
      date: "16 Feb 25",
      property: "AB 23456789",
      category: "Category",
      debit: "AED 000,000,000",
      credit: "AED 000,000,000",
      balanceDb: "AED 000,000,000",
      balanceCr: "AED 000,000,000",
    },
    {
      id: "4",
      date: "16 Feb 25",
      property: "AB 23456789",
      category: "Category",
      debit: "AED 000,000,000",
      credit: "AED 000,000,000",
      balanceDb: "AED 000,000,000",
      balanceCr: "AED 000,000,000",
    },
    {
      id: "5",
      date: "16 Feb 25",
      property: "AB 23456789",
      category: "Category",
      debit: "AED 000,000,000",
      credit: "AED 000,000,000",
      balanceDb: "AED 000,000,000",
      balanceCr: "AED 000,000,000",
    },
    {
      id: "6",
      date: "16 Feb 25",
      property: "AB 23456789",
      category: "Category",
      debit: "AED 000,000,000",
      credit: "AED 000,000,000",
      balanceDb: "AED 000,000,000",
      balanceCr: "AED 000,000,000",
    },
    {
      id: "7",
      date: "16 Feb 25",
      property: "AB 23456789",
      category: "Category",
      debit: "AED 000,000,000",
      credit: "AED 000,000,000",
      balanceDb: "AED 000,000,000",
      balanceCr: "AED 000,000,000",
    },
    {
      id: "8",
      date: "16 Feb 25",
      property: "AB 23456789",
      category: "Category",
      debit: "AED 000,000,000",
      credit: "AED 000,000,000",
      balanceDb: "AED 000,000,000",
      balanceCr: "AED 000,000,000",
    },
    {
      id: "9",
      date: "16 Feb 25",
      property: "AB 23456789",
      category: "Category",
      debit: "AED 000,000,000",
      credit: "AED 000,000,000",
      balanceDb: "AED 000,000,000",
      balanceCr: "AED 000,000,000",
    },
    {
      id: "10",
      date: "16 Feb 25",
      property: "AB 23456789",
      category: "Category",
      debit: "AED 000,000,000",
      credit: "AED 000,000,000",
      balanceDb: "AED 000,000,000",
      balanceCr: "AED 000,000,000",
    },
    {
      id: "11",
      date: "16 Feb 25",
      property: "AB 23456789",
      category: "Category",
      debit: "AED 000,000,000",
      credit: "AED 000,000,000",
      balanceDb: "AED 000,000,000",
      balanceCr: "AED 000,000,000",
    },
  ];

  return (
    <div className="flex flex-col w-full h-auto px-[24px] pt-[24px] pb-[20px] rounded-[4px] gap-[8px] border border-[#E6E6E6] bg-[#FFFFFF]">
      <div className="flex flex-col w-full pt-[12px] gap-[4px]">
        <div className="flex w-full justify-between items-center">
          <span className=" font-PenumbraSansStd h-2b text-[#01407E]">
            General Ledger
          </span>
          <span className=" font-SeoulNamsan web-h-3 text-[#0A0A0A]">
            All Properties
          </span>
          <span className=" font-SeoulNamsan web-b-3 text-[#01407E]">
            This Quarter
          </span>
        </div>
        <div className="w-full border border-[#D8DCE0]"></div>
      </div>

      <div className="w-full overflow-x-auto no-scrollbar">
        <table className="flex flex-col gap-1 w-full min-w-[922px]">
          <thead>
            <tr className="flex justify-between items-center bg-[#01407E] px-[12px] py-2">
              <th className="flex items-center w-[66px] h-[24px] gap-1">
                  <img
                    src="/icons/polygon.svg"
                    alt="triangle"
                    className="w-[10px] h-[9px]"
                  />
                  <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                    Date
                  </span>
              </th>

              <th className="flex items-center w-[88px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Property
                </span>
              </th>

              <th className="flex items-center w-[140px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Category/Type
                </span>
              </th>

              <th className="flex items-center w-[108px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Debit
                </span>
              </th>

              <th className="flex items-center w-[108px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Credit
                </span>
              </th>

              <th className="flex items-center w-[124px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Balance DB
                </span>
              </th>

              <th className="flex items-center w-[124px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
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
          <tbody className="flex flex-col gap-1">
            {otherIncome.map((value) => {
              return (
                <React.Fragment key={value.id}>
                  <tr className="flex justify-between items-center px-[12px] py-[6px] hover:bg-[#F4F3EF]">
                    <td className=" whitespace-nowrap flex items-center justify-start w-[66px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.date}
                    </td>
                    <td className=" whitespace-nowrap flex items-center justify-start w-[88px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.property}
                    </td>
                    <td className=" whitespace-nowrap flex items-center justify-start w-[140px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.category}
                    </td>
                    <td className="whitespace-nowrap flex items-center justify-start w-[108px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.debit}
                    </td>
                    <td className=" whitespace-nowrap flex justify-start items-center w-[108px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.credit}
                    </td>
                    <td className=" whitespace-nowrap flex justify-start items-center w-[124px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.balanceDb}
                    </td>
                    <td className=" whitespace-nowrap flex justify-start items-center w-[124px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.balanceCr}
                    </td>
                    <td className="w-[7px] h-[12px]">
                      <img
                        src="/icons/rightArrowBlue.svg"
                        alt="right arrow"
                        className="w-[7px] h-[12px]"
                      />
                    </td>
                  </tr>
                  <tr className="flex justify-between items-center px-[12px] hover:bg-[#F4F3EF]">
                    <td className=" w-[66px] h-6 gap-[8px]"></td>
                    <td className=" w-[88px] h-6 gap-[8px]"></td>
                    <td className=" w-[140px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      Type
                    </td>
                    <td className=" w-[108px] h-6 gap-[8px]"></td>
                    <td className=" w-[108px] h-6 gap-[8px]"></td>
                    <td className=" w-[124px] h-6 gap-[8px]"></td>
                    <td className="w-[124px] h-6 gap-[8px]"></td>
                    <td className="w-[7px] h-[12px]"></td>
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
