"use client";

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

const SalesToTargetChart = () => {

  return (
    <div className="bg-[#F4F3EF] rounded-lg pt-6 pb-9 px-9 flex-c justify-between border border-[#E6E6E6] w-full max-xl:gap-2 h-[851px] ">
      {/* Header */}
      <div className="flex flex-col gap-2">
                <div className="flex justify-between gap-2 pt-4">
                    <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">
                    Sales To Target
                    </h2>
                    <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex  items-center">
                        <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px] px-2">
                            <option className='text-[12px] border-none outline-none'>Last Week</option>
                            <option className='text-[12px] border-none outline-none'>Next 6Week</option>

                        </select>
                        <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' />
                    </span>
                </div>
                <div className="border-05p"></div>
            </div>

      {/* Bar Chart using Recharts */}
      <div className="w-full sm:h-[328px] md:h-[596px] ">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={conversionData} layout="vertical">
            <XAxis type="number" hide />
            <YAxis dataKey="day" axisLine={false} tickLine={false} type="category" width={40} />
            <Tooltip />
            <Bar dataKey="leads" fill="#01407E" stackId={1} barSize={16} radius={[9, 9, 9, 9]} />
            <Bar dataKey="sales" fill="#76B0FF" stackId={2} barSize={16} radius={[9, 9, 9, 9]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center h-4 gap-4 mt-2 font-PenumbraSansStd text-0a">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 bg-[#01407E] rounded-[3px] "></div>
          <span className="link-2">LEADS</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 bg-[#B3E5FC] rounded-[3px] "></div>
          <span className="link-2">SALES</span>
        </div>
      </div>

      <div className="w-full h-fit flex-c justify-between">
        {/* Stats */}
      <div className="flex justify-between text-center h-[50px] web-h-0 text-00 align-bottom">
        <div className=" flex flex-col gap-3">
          <p className="">123,456,789</p>
          <p className="link-2 text-[#01407E]">VISITORS</p>
        </div>
        <div className=" flex flex-col gap-3">
          <p className="">123,456,789</p>
          <p className="font-PenumbraSansStd link-2 text-[#01407E]">LEADS</p>
        </div>
        <div className=" flex flex-col gap-3">
          <p className="text-[#AD0505]">123,456,789</p>
          <p className="link-2 text-[#01407E]">SALES</p>
        </div>
      </div>

      {/* Rates */}
      {/* <div className="flex justify-between text-center web-h-0">
        <div>
          <p className="text-[#0259B0]">00%</p>
          <p className="text-[#717375] font-PenumbraSansStd link-2">LEADS RATE</p>
        </div>
        <div>
          <p className="text-[#0259B0]">00%</p>
          <p className="text-[#717375] font-PenumbraSansStd link-2">SALES RATE</p>
        </div>
      </div> */}

      </div>
    </div>
  );
};

export default SalesToTargetChart;
