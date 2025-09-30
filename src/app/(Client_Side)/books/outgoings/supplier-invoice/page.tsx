import React from "react";

const page = () => {
  const suppliersInvoice = [
    {
      id: "1",
      date: "24 Nov 24",
      invoice: "1234567890",
      property: "AB 23456789",
      supplier: "supplier",
      contract: "123456789",
      amount: "AED 000,000,000",
      status: "Late",
      due: "13 June 25",
    },
    {
      id: "2",
      date: "24 Nov 24",
      invoice: "1234567890",
      property: "AB 23456789",
      supplier: "supplier",
      contract: "123456789",
      amount: "AED 000,000,000",
      status: "Late",
      due: "13 June 25",
    },
    {
      id: "3",
      date: "24 Nov 24",
      invoice: "1234567890",
      property: "AB 23456789",
      supplier: "supplier",
      contract: "123456789",
      amount: "AED 000,000,000",
      status: "Late",
      due: "13 June 25",
    },
    {
      id: "4",
      date: "24 Nov 24",
      invoice: "1234567890",
      property: "AB 23456789",
      supplier: "supplier",
      contract: "123456789",
      amount: "AED 000,000,000",
      status: "Late",
      due: "13 June 25",
    },
    {
      id: "5",
      date: "24 Nov 24",
      invoice: "1234567890",
      property: "AB 23456789",
      supplier: "supplier",
      contract: "123456789",
      amount: "AED 000,000,000",
      status: "Late",
      due: "13 June 25",
    },
    {
      id: "6",
      date: "24 Nov 24",
      invoice: "1234567890",
      property: "AB 23456789",
      supplier: "supplier",
      contract: "123456789",
      amount: "AED 000,000,000",
      status: "Late",
      due: "13 June 25",
    },
    {
      id: "7",
      date: "24 Nov 24",
      invoice: "1234567890",
      property: "AB 23456789",
      supplier: "supplier",
      contract: "123456789",
      amount: "AED 000,000,000",
      status: "Late",
      due: "13 June 25",
    },
    {
      id: "8",
      date: "24 Nov 24",
      invoice: "1234567890",
      property: "AB 23456789",
      supplier: "supplier",
      contract: "123456789",
      amount: "AED 000,000,000",
      status: "Late",
      due: "13 June 25",
    },
    {
      id: "9",
      date: "24 Nov 24",
      invoice: "1234567890",
      property: "AB 23456789",
      supplier: "supplier",
      contract: "123456789",
      amount: "AED 000,000,000",
      status: "Late",
      due: "13 June 25",
    },
    {
      id: "10",
      date: "24 Nov 24",
      invoice: "1234567890",
      property: "AB 23456789",
      supplier: "supplier",
      contract: "123456789",
      amount: "AED 000,000,000",
      status: "Late",
      due: "13 June 25",
    },
    {
      id: "11",
      date: "24 Nov 24",
      invoice: "1234567890",
      property: "AB 23456789",
      supplier: "supplier",
      contract: "123456789",
      amount: "AED 000,000,000",
      status: "Late",
      due: "13 June 25",
    },
  ];

  return (
    <div className="flex flex-col w-full h-auto px-[24px] pt-[24px] pb-[20px] rounded-[4px] gap-[8px] border border-[#E6E6E6] bg-[#FFFFFF]">
      <div className="flex flex-col w-full pt-[12px] gap-[4px]">
        <div className="flex w-full justify-between items-center h-[28px]">
          <span className=" font-PenumbraSansStd h-2b text-[#01407E]">
            Suppliers Invoices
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
                <div className="flex gap-1 items-center">
                  <img
                    src="/icons/polygon.svg"
                    alt="triangle"
                    className="w-[10px] h-[9px]"
                  />
                  <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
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
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Invoice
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

              <th className="flex items-center w-[160px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Supplier
                </span>
              </th>

              <th className="flex items-center w-[88px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  Contact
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

              <th className="flex items-center w-[68px] h-[24px] gap-[4px]">
                <img
                  src="/icons/polygon.svg"
                  alt="triangle"
                  className="w-[10px] h-[9px]"
                />
                <span className="font-PenumbraSansStd link-1 mt-[2px] text-white">
                  DUE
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
            {suppliersInvoice.map((value) => {
              return (
                <React.Fragment key={value.id}>
                  <tr className="flex justify-between items-center px-[12px] py-[6px] hover:bg-[#F4F3EF]">
                    <td className=" whitespace-nowrap flex items-center justify-start w-[96px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      <img
                        src="/icons/tick-square-black.svg"
                        alt="tick"
                        className="w-[20px] h-[20px]"
                      />
                      {value.date}
                    </td>
                    <td className="flex items-center justify-start w-[88px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.invoice}
                    </td>
                    <td className=" whitespace-nowrap flex items-center justify-start w-[88px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.property}
                    </td>
                    <td className="whitespace-nowrap overflow-hidden flex items-center justify-start w-[160px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.supplier}
                    </td>
                    <td className=" whitespace-nowrap flex justify-start items-center w-[88px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.contract}
                    </td>
                    <td className=" whitespace-nowrap flex justify-start items-center w-[108px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.amount}
                    </td>
                    <td className=" whitespace-nowrap flex justify-start items-center w-[64px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.status}
                    </td>
                    <td className=" whitespace-nowrap flex justify-start items-center w-[68px] h-6 gap-[8px] font-SeoulNamsan web-b-3 text-[#0A0A0A]">
                      {value.due}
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
