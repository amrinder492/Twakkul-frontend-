"use client";

import NetRevenueDetailesBox from "@/components/Developer/revenue/NetRevenueDetailesBox";
import React, { useState } from "react";

const Page = () => {
  const [show, setshow] = useState(false);

  // Sample Data
  const data = [
    {
      date: "12,10,24",
      type: "Sale",
      contract: "123456789",
      customer: "Ahmed Mahmood",
      gross: "000,000,000",
      net: "000,000,000",
    },
    {
      date: "12,10,24",
      type: "Sale",
      contract: "123456789",
      customer: "Ahmed Mahmood",
      gross: "000,000,000",
      net: "000,000,000",
    },
    {
      date: "12,10,24",
      type: "Sale",
      contract: "123456789",
      customer: "Ahmed Mahmood",
      gross: "000,000,000",
      net: "000,000,000",
    },
    {
      date: "12,10,24",
      type: "Sale",
      contract: "123456789",
      customer: "Ahmed Mahmood",
      gross: "000,000,000",
      net: "000,000,000",
    },
    {
      date: "12,10,24",
      type: "EOI",
      contract: "123456789",
      customer: "Ahmed Mahmood",
      gross: "000,000,000",
      net: "000,000,000",
    },
    {
      date: "12,10,24",
      type: "Reservation",
      contract: "123456789",
      customer: "Ahmed Mahmood",
      gross: "000,000,000",
      net: "000,000,000",
    },
    {
      date: "12,10,24",
      type: "Sale",
      contract: "123456789",
      customer: "Ahmed Mahmood",
      gross: "000,000,000",
      net: "000,000,000",
    },
    {
      date: "12,10,24",
      type: "EOI",
      contract: "123456789",
      customer: "Ahmed Mahmood",
      gross: "000,000,000",
      net: "000,000,000",
    },
    {
      date: "12,10,24",
      type: "Reservation",
      contract: "123456789",
      customer: "Ahmed Mahmood",
      gross: "000,000,000",
      net: "000,000,000",
    },
    {
      date: "12,10,24",
      type: "Sale",
      contract: "123456789",
      customer: "Ahmed Mahmood",
      gross: "000,000,000",
      net: "000,000,000",
    },
    {
      date: "12,10,24",
      type: "EOI",
      contract: "123456789",
      customer: "Ahmed Mahmood",
      gross: "000,000,000",
      net: "000,000,000",
    },
    {
      date: "12,10,24",
      type: "Reservation",
      contract: "123456789",
      customer: "Ahmed Mahmood",
      gross: "000,000,000",
      net: "000,000,000",
    },
    {
      date: "12,10,24",
      type: "Reservation",
      contract: "123456789",
      customer: "Ahmed Mahmood",
      gross: "000,000,000",
      net: "000,000,000",
    },
  ];

  const handleClick = (value: boolean) => {
    setshow(value);
  };

  return (
    <div className=" bg-white w-full overflow-auto px-12 pt-6 pb-9 flex-c gap-5 rounded-[4px] border-1p max-h-[596px]">
      {/* // heading */}
      <div className="w-full flex flex-col gap-2">
        <div className="flex justify-between w-full pt-4 items-end">
          <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">Revenue</h2>
          <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
            {/* This Week */}
            <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px]">
              <option className="text-[12px] border-none outline-none">
                This Year
              </option>
              <option className="text-[12px] border-none outline-none">
                Next Year
              </option>
            </select>
            <img
              src="/icons/arrowBlue.svg"
              alt="arrowBlue"
              className="h-[16px] w-3"
            />
          </span>
        </div>
        <div className="border-05p w-full"></div>
      </div>

      <div className="w-full flex justify-between items-center">
        <h4 className="web-h-2 text-0a">Total Revenue</h4>
        <div className="w-fit flex gap-9 items-center web-h-2 text-0a text-right">
          <h4>AED</h4>
          <h4>100,999,249,000</h4>
        </div>
      </div>

      <div className="w-full overflow-x-auto no-scrollbar">
        <table className="w-full bg-white">
          {/* Table Header */}
          <thead className="bg-[#F4F6F9] text-left text-[#01407E] ">
            <tr className="bg-[#01407E] text-white font-PenumbraSansStd text-[14px] leading-[21px] tracking-[0.03em] align-bottom font-[400]">
              <th className="p-3 min-w-10">
                <img
                  src="/icons/tick-square.svg"
                  alt="icon"
                  className="h-5 w-5"
                />
              </th>
              {/* !Pending these arrows and name labels show the data and data sorting when clicked */}
              <th className="p-3 min-w-16">&#x25b2; DATE</th>
              <th className="p-3 min-w-16">&#x25b2; TYPE</th>
              <th className="p-3 min-w-32">&#x25b2; CONTRACT</th>
              <th className="p-3 min-w-40">&#x25b2; CUSTOMER</th>
              <th className="p-3 min-w-16">&#x25b2; GROSS</th>
              <th className="p-3 min-w-16">&#x25b2; NET</th>
              <th className="p-3 min-w-28 text-center">&#x25b2; ACTION</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {data.map((row, index) => (
              <tr
                key={index}
                className={`border-b web-b-2 items-center ${
                  index % 2 === 0 ? "bg-white" : "bg-[#F4F3EF]"
                } `}
              >
                <td className="p-3 text-center">
                  <img
                    src="/icons/tick-square-black.svg"
                    alt="icon"
                    className="text-white h-5 w-5"
                  />
                </td>
                <td className="p-3">{row.date}</td>
                <td className="p-3">{row.type}</td>
                <td className="p-3">{row.contract}</td>
                <td className="p-3">{row.customer}</td>
                <td className="p-3">{row.gross}</td>
                <td className="p-3">{row.net}</td>
                <td
                  onClick={() => handleClick(true)}
                  className="p-3 text-[#01407E] cursor-pointer text-center grid grid-cols-2 gap-2 justify-center items-center"
                >
                  View{" "}
                  <img
                    src="/icons/rightArrowBlue.svg"
                    alt="icon"
                    className="h-3 w-[7px]"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* <div className={`hidden ${show && " !block"}`}>
            </div> */}

      {show && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setshow(false)}
        >
          <NetRevenueDetailesBox fc={handleClick} />
        </div>
      )}
    </div>
  );
};

export default Page;
