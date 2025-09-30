import React from "react";

const page = () => {
  const refunds = [
    {
      id: "1",
      date: "27 Jan 25",
      crNote: "1234567890",
      Reference: "1234567890",
      customer: "Customer Name",
      contract: "1234567890",
      status: "Applied",
      invoice: "1234567890",
      amount: "AED 000,000,000",
    },
    {
      id: "2",
      date: "27 Jan 25",
      crNote: "1234567890",
      Reference: "1234567890",
      customer: "Customer Name",
      contract: "1234567890",
      status: "Pending",
      invoice: " ",
      amount: "AED 000,000,000",
    },
    {
      id: "3",
      date: "27 Jan 25",
      crNote: "1234567890",
      Reference: "1234567890",
      customer: "Customer Name",
      contract: "1234567890",
      status: "Pending",
      invoice: " ",
      amount: "AED 000,000,000",
    },
    {
      id: "4",
      date: "27 Jan 25",
      crNote: "1234567890",
      Reference: "1234567890",
      customer: "Customer Name",
      contract: "1234567890",
      status: "Applied",
      invoice: "1234567890",
      amount: "AED 000,000,000",
    },
    {
      id: "5",
      date: "27 Jan 25",
      crNote: "1234567890",
      Reference: "1234567890",
      customer: "Customer Name",
      contract: "1234567890",
      status: "Applied",
      invoice: "1234567890",
      amount: "AED 000,000,000",
    },
  ];

  return (
    <div className="flex flex-col w-full h-auto px-[24px] pt-[24px] pb-[20px] rounded-[4px] gap-[8px] border border-[#E6E6E6] bg-[#FFFFFF]">
      <div className="flex flex-col w-full pt-[12px] gap-[4px]">
        <div className="flex w-full justify-between items-center h-[28px]">
          <span className=" font-PenumbraSansStd h-2b text-[#01407E]">
            Customer Refunds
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
              <th className="flex items-center w-[96px] h-[24px] gap-2">
                <img
                  src="/icons/tick-square.svg"
                  alt="tick"
                  className="w-[20px] h-[20px] my-[2px]"
                />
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
                  CR Note
                </span>
              </th>

              <th className="flex items-center w-[88px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Reference
                </span>
              </th>

              <th className="flex items-center w-[160px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Customer
                </span>
              </th>

              <th className="flex items-center w-[88px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Contract
                </span>
              </th>

              <th className="flex items-center w-[68px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Status
                </span>
              </th>

              <th className="flex items-center w-[88px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Invoice
                </span>
              </th>

              <th className="flex items-center w-[108px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Amount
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
            {refunds.map((value) => {
              return (
                <React.Fragment key={value.id}>
                  <tr className="flex justify-between items-center px-[12px] py-[6px] hover:bg-[#F4F3EF]">
                    <td className=" whitespace-nowrap flex items-center justify-start w-[92px] h-6 web-b-3 gap-[8px] font-SeoulNamsan text-[#0A0A0A]">
                      <img
                        src="/icons/tick-square-black.svg"
                        alt="tick"
                        className="w-[20px] h-[20px]"
                      />
                      {value.date}
                    </td>
                    <td className="flex items-center justify-start w-[88px] h-6 web-b-3 gap-[8px] font-SeoulNamsan text-[#0A0A0A]">
                      {value.crNote}
                    </td>
                    <td className=" whitespace-nowrap flex items-center justify-start w-[88px] h-6 web-b-3 gap-[8px] font-SeoulNamsan text-[#0A0A0A]">
                      {value.Reference}
                    </td>
                    <td className="whitespace-nowrap flex items-center justify-start w-[160px] h-6 web-b-3 gap-[8px] font-SeoulNamsan text-[#0A0A0A]">
                      {value.customer}
                    </td>
                    <td className=" whitespace-nowrap flex justify-start items-center w-[88px] h-6 web-b-3 gap-[8px] font-SeoulNamsan text-[#0A0A0A]">
                      {value.contract}
                    </td>
                    <td className=" whitespace-nowrap flex justify-start items-center w-[68px] h-6 web-b-3 gap-[8px] font-SeoulNamsan text-[#0A0A0A]">
                      {value.status}
                    </td>
                    <td className=" whitespace-nowrap flex justify-start items-center w-[88px] h-6 web-b-3 gap-[8px] font-SeoulNamsan text-[#0A0A0A]">
                      {value.invoice}
                    </td>
                    <td className=" whitespace-nowrap flex justify-start items-center w-[108px] h-6 web-b-3 gap-[8px] font-SeoulNamsan text-[#0A0A0A]">
                      {value.amount}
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
