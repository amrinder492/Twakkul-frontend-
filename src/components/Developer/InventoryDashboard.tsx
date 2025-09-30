"use client";

import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const InventoryDashboard = () => {
  const [barSize, setBarSize] = useState(16); // Default bar size

  useEffect(() => {
    const updateBarSize = () => {
      const screenWidth = window.innerWidth;

      if (screenWidth < 440) setBarSize(3); // Small screens (mobile)
      else if (screenWidth < 1024) setBarSize(5); // Tablets
      else setBarSize(6); // Default for larger screens
    };
    updateBarSize(); // Initial call
    window.addEventListener("resize", updateBarSize); // Update on resize

    return () => window.removeEventListener("resize", updateBarSize);
  }, []);

  const barData = [
    {
      day: "MON",
      units: 300,
      units2: 380,
      units3: 520,
      units4: 610,
      units5: 590,
      units6: 430,
      units7: 415,
    },
    {
      day: "TUE",
      units: 380,
      units2: 360,
      units3: 400,
      units4: 695,
      units5: 570,
      units6: 410,
      units7: 390,
    },
    {
      day: "WED",
      units: 320,
      units2: 300,
      units3: 750,
      units4: 630,
      units5: 510,
      units6: 340,
      units7: 325,
    },
    {
      day: "THU",
      units: 350,
      units2: 430,
      units3: 470,
      units4: 660,
      units5: 540,
      units6: 480,
      units7: 455,
    },
    {
      day: "FRI",
      units: 370,
      units2: 350,
      units3: 490,
      units4: 680,
      units5: 560,
      units6: 400,
      units7: 375,
    },
    {
      day: "SAT",
      units: 310,
      units2: 390,
      units3: 430,
      units4: 620,
      units5: 500,
      units6: 440,
      units7: 415,
    },
    {
      day: "SUN",
      units: 500,
      units2: 480,
      units3: 720,
      units4: 610,
      units5: 490,
      units6: 530,
      units7: 505,
    },
  ];

  const demandData = [
    "1 BEDROOM APT",
    "STUDIO APT",
    "3 BEDROOM APT",
    "2 BEDROOM APT",
    "4 BEDROOM APT",
    "4 BEDROOM TOWNHOUSE",
    "5 BEDROOM TOWNHOUSE",
    "5 BEDROOM PENTHOUSE",
  ].map((label, index) => ({
    label,
    percentage: 77 + index * Math.floor(Math.random() * 10),
  }));

  return (
    <div className="xl:h-[587px] h-full w-full max-w-full flex max-xl:flex-wrap gap-3 mx-auto">
      {/* Inventory Chart */}
      <div className="flex-c gap-5 xl:w-2/3 w-full bg-[#F4F3EF] border-1p !border-[#E6E6E6] p-3 md:px-9 pb-9 pt-6 rounded-lg ">
        <div className="flex-c gap-2">
          <div className="flex justify-between pt-4 ">
            <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">
              INVENTORY
            </h2>
            <span className="flex gap-3 items-center">
              <select className="-mr-4 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px] px-2">
                <option className="text-[12px] border-none outline-none">
                  This Week
                </option>
                <option className="text-[12px] border-none outline-none">
                  Next Week
                </option>
              </select>
              <img
                src="/icons/arrowBlue.svg"
                alt="arrowBlue"
                className="h-[16px] w-3"
              />
            </span>
          </div>
          <div className="border-05p"></div>
        </div>

        {/* Bar Chart  */}
        <div className="sm:w-full w- [109%] xl:max-w-full sm:max-w-[840px] h-[269px]  mx-auto">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid
                strokeDasharray={"0 0"}
                vertical={false}
                className="z-20"
              />
              <XAxis dataKey="day" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} orientation="right" />
              {/* <Tooltip /> */}
              <Bar
                dataKey="units"
                fill="#01407E"
                barSize={barSize}
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="units2"
                fill="#01407E"
                barSize={barSize}
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="units3"
                fill="#01407E"
                barSize={barSize}
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="units4"
                fill="#01407E"
                barSize={barSize}
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="units5"
                fill="#01407E"
                barSize={barSize}
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="units6"
                fill="#01407E"
                barSize={barSize}
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="units7"
                fill="#01407E"
                barSize={barSize}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full h-fit flex max-md:flex-wrap gap-12">
          <div className="xl:w-1/2 w-full flex-c justify-between gap-3 h-fit">
            {Array(4)
              .fill(0)
              .map((e, i) => {
                return (
                  <>
                    {" "}
                    <div
                      key={i}
                      className="w-full h-[27px] flex justify-between items-center"
                    >
                      <div className="w-fit flex gap-3 items-center">
                        <div className="h-4 w-4 bg-[#0371E3] rounded-[3px]"></div>
                        <h4 className="text-[17px] leading-[27px] tracking-[-0.25%] text-0a">
                          Unit Category
                        </h4>
                      </div>

                      <div className="flex xl:gap-5 gap-14 items-center">
                        <h4>00%</h4>
                        <h4>0,000</h4>
                      </div>
                    </div>
                    {i < 3 && <div className="border-05p"></div>}
                  </>
                );
              })}
          </div>

          <div className="xl:w-1/2 w-full flex-c justify-between gap-3 h-fit">
            {Array(4)
              .fill(0)
              .map((e, i) => {
                return (
                  <>
                    {" "}
                    <div
                      key={i}
                      className="w-full h-[27px] flex justify-between items-center"
                    >
                      <div className="w-fit flex gap-3 items-center">
                        <div className="h-4 w-4 bg-[#0371E3] rounded-[3px]"></div>
                        <h4 className="text-[17px] leading-[27px] tracking-[-0.25%] text-0a">
                          Unit Category
                        </h4>
                      </div>

                      <div className="flex xl:gap-5 gap-14 items-center">
                        <h4>00%</h4>
                        <h4>0,000</h4>
                      </div>
                    </div>
                    {i < 3 && <div className="border-05p"></div>}
                  </>
                );
              })}
          </div>
        </div>
      </div>

      {/* Leads/Demand Section  */}
      <div className="xl:w-1/3 w-full lg:min-w-[375px] bg-[#F4F3EF] rounded-lg border-1p !border-[#E6E6E6] flex-c gap-5 p-3 md:px-9 pb-9 pt-6 ">
        <div className="flex-c gap-2">
          <div className="flex justify-between items-center pt-4">
            <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">
              LEADS / DEMAND
            </h2>
            <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
              <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px]">
                <option className="text-[12px] border-none outline-none">
                  This Week
                </option>
                <option className="text-[12px] border-none outline-none">
                  Next Week
                </option>
              </select>
              <img
                src="/icons/arrowBlue.svg"
                alt="arrowBlue"
                className="h-[16px] w-3"
              />
            </span>
          </div>
          <div className="border-05p"></div>
        </div>

        <div className="flex-c justify-between h-full">
          {demandData.map((item, index) => (
            <div
              key={index}
              className="h-[51px] w-full flex-c justify-center  gap-0 pt-1"
            >
              <div className="link-1 text-left w-fit text-0a ">
                {item.label}
              </div>
              <div className="rounded-[4px] h-6 relative">
                <div
                  className="bg-[#01407E] h-6 rounded-[4px] text- xs text-white text-right flex items-center justify-end px-3 web-h-5"
                  style={{
                    width: `${item.percentage >= 100 ? 100 : item.percentage}%`,
                  }}
                >
                  {item.percentage >= 100 ? 100 : item.percentage}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InventoryDashboard;
