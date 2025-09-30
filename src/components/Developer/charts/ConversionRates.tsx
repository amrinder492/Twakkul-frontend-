"use client";

// import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const conversionData = [
  { day: "MON", leads: 40, sales: 60 },
  { day: "TUE", leads: 70, sales: 50 },
  { day: "WED", leads: 50, sales: 40 },
  { day: "THU", leads: 30, sales: 50 },
  { day: "FRI", leads: 20, sales: 30 },
  { day: "SAT", leads: 60, sales: 70 },
  { day: "SUN", leads: 40, sales: 50 },
];

const ConversionRates = () => {
  // const [selectedPeriod, setSelectedPeriod] = useState("Last Week");

  return (
// <!--     <div className="bg-[#F4F3EF] rounded-lg px-9 pt-6 pb-9 flex flex-col justify-between border border-[#E6E6E6] w-full max-xl:w-[440px] xl:max-w-full h-full max-xl:gap-2  "> -->
    <div className="bg-[#F4F3EF] rounded-lg py-6 px-9 flex flex-col border border-[#E6E6E6] w-full max-xl:w-[440px] xl:max-w-full h-full max-xl:gap-2 ">
      {/* Header */}
      <div className="flex-c gap-2">
                <div className="flex justify-between gap-2 pt-4">
                    <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">
                    CONVERSION RATES
                    </h2>
                    <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
                        <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px] ">
                            <option className='text-[12px] border-none outline-none'>Last Week</option>
                            <option className='text-[12px] border-none outline-none'>Next 6Week</option>

                        </select>
                        <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' />
                    </span>
                </div>
                <div className="border-05p"></div>
            </div>

      {/* Bar Chart using Recharts */}
      <div className="w-full sm:h-[377px] mt-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={conversionData} layout="vertical">
            <XAxis type="number" hide />
            <YAxis dataKey="day" axisLine={false} tickLine={false} type="category" width={40} />
            <Tooltip />
            <Bar dataKey="leads" fill="#01407E" stackId={1} barSize={16} radius={[9, 0, 0, 9]} />
            <Bar dataKey="sales" fill="#76B0FF" stackId={1} barSize={16} radius={[0, 9, 9, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 my-9 font-PenumbraSansStd text-0a h-[21px]">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 bg-[#01407E] rounded-[3px] "></div>
          <span className="link-2">LEADS</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 bg-[#B3E5FC] rounded-[3px] "></div>
          <span className="link-2">SALES</span>
        </div>
      </div>

      <div className="w-full h-[126px] flex-c justify-between">
        {/* Stats */}
      <div className="flex justify-between text-center h-[50px] web-h-0 text-00 align-bottom">
        <div className="w-full max-w-[100px]">
          <p className="">29,000</p>
          <p className="link-2 text-[#717375] mt-1">VISITORS</p>
        </div>
        <div className="w-full max-w-[100px]">
          <p className="">15,900</p>
          <p className="font-PenumbraSansStd link-2 text-[#717375] mt-1">LEADS</p>
        </div>
        <div className="w-full max-w-[100px]">
          <p className="">1,250</p>
          <p className="link-2 text-[#717375] mt-1">SALES</p>
        </div>
      </div>

      {/* Rates */}
      <div className="flex justify-between text-center web-h-0">
        <div className=" w-full max-w-[100px]">
          <p className="text-[#0259B0]">00%</p>
          <p className="text-[#717375] font-PenumbraSansStd link-2">LEADS RATE</p>
        </div>
        <div className=" w-full max-w-[100px]">
          <p className="text-[#0259B0]">00%</p>
          <p className="text-[#717375] font-PenumbraSansStd link-2">SALES RATE</p>
        </div>
      </div>

      </div>
    </div>
  );
};

export default ConversionRates;
