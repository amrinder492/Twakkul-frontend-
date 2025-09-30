"use client";

import React from "react";
import InvestmentChart from "./InvestmentChart";
// import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
// import InvestmentCalculator from './InvestmentCalculator'

const PortFolioListDetailsChart = () => {
  // const [unitRange, setUnitRange] = useState([500000, 2500000]);
  // const initialInvestment = 500000;
  // const [years, setYears] = useState(15);

  // const yieldValue = initialInvestment * 0.05 * years; // 5% annual yield
  // const growthValue = initialInvestment * (1 + 0.08) ** years; // 8% growth rate
  // const roiValue = yieldValue + growthValue;

  return (
    <div className="bg-[#F4F3EF] h-full w-full py-[48px] px-4 lg:px-9 mx-auto">
      <div className="w-full h-full py-6 xl:px-[164px] px-4 flex flex-col gap-9 ">
        {/* //  Heading   */}
        <div className="w-full h-[28px] flex-c gap-3 ">
          <h4 className="uppercase text-[#AD0505] font-PenumbraSansStd h-2b ">
            return on Investment
          </h4>
          <div className="border-05p w-full"></div>
        </div>

        {/* // Chart  */}
        <div className="w-full h-full">
          <InvestmentChart />
        </div>

        {/* Unit Price */}
        <div className="w-full h-fit flex flex-col gap-6 py-4">
            <div className="flex justify-between web-b-1">
              <span>Unit Price</span>
              <span className="web-h-2">AED 000,000,000</span>
            </div>
            <div className="border border-[#D8DCE0]"></div>
          <div className="flex justify-between web-b-1 ">
            <span>Initial Investment</span>
            <span className="web-h-2">AED 000,000,000</span>
          </div>
          <div className="border border-[#D8DCE0]"></div>
        </div>

        {/* Projected Growth */}
        <div className="w-full h-full flex max-lg:flex-wrap justify-between gap-[72px]">
            {/* 5y */}
          <div className=" w-full flex flex-col gap-11">
            <div className=" w-full flex-c gap-3">
              <div className="flex justify-between web-h-2 align-bottom ">
                <span>5Y Projected Growth</span>               
              </div>
            </div>

            <div className=" flex justify-between gap-5">
              <div className=" w-full h-full text-[#0A0A0A] flex flex-col justify-evenly gap-5 ">

                <div className="flex justify-between ">
                  <span className="flex items-center gap-1 web-b-2 ">
                    Yield
                    <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                  </span>
                  <span className="text-[17px] leading-[28px] tracking-[1%]">
                    AED 000,000,000
                  </span>
                </div>

                <div className="w-full border-05p"></div>

                <div className="flex justify-between ">
                  <span className="flex items-center gap-1 web-b-2 ">
                    Growth
                    <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                  </span>
                  <span className="text-[17px] leading-[28px] tracking-[1%]">
                    AED 000,000,000
                  </span>
                </div>

                <div className="w-full border-05p"></div>

                <div className="flex justify-between ">
                  <span className="flex items-center gap-1 web-b-2 ">
                   ROI
                    <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                  </span>
                  <span className="text-[17px] leading-[28px] tracking-[1%]">
                    AED 000,000,000
                  </span>
                </div>

                <div className="w-full border-05p"></div>
              </div>
            </div>
          </div>
          {/* 10y */}
          <div className=" w-full flex flex-col gap-11">
            <div className=" w-full flex-c gap-3">
              <div className="flex justify-between web-h-2 align-bottom ">
                <span>10Y Projected Growth</span>               
              </div>
            </div>

            <div className=" flex justify-between gap-5">
              <div className=" w-full h-full text-[#0A0A0A] flex flex-col justify-evenly gap-5 ">

                <div className="flex justify-between ">
                  <span className="flex items-center gap-1 web-b-2 ">
                    Yield
                    <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                  </span>
                  <span className="text-[17px] leading-[28px] tracking-[1%]">
                    AED 000,000,000
                  </span>
                </div>

                <div className="w-full border-05p"></div>

                <div className="flex justify-between ">
                  <span className="flex items-center gap-1 web-b-2 ">
                    Growth
                    <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                  </span>
                  <span className="text-[17px] leading-[28px] tracking-[1%]">
                    AED 000,000,000
                  </span>
                </div>

                <div className="w-full border-05p"></div>

                <div className="flex justify-between">
                  <span className="flex items-center gap-1 web-b-2 ">
                   ROI
                    <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                  </span>
                  <span className="text-[17px] leading-[28px] tracking-[1%]">
                    AED 000,000,000
                  </span>
                </div>

                <div className="w-full border-05p"></div>
              </div>
            </div>
          </div>
          {/* 15y */}
          <div className=" w-full flex flex-col gap-11">
            <div className=" w-full flex-c gap-3">
              <div className="flex justify-between web-h-2 align-bottom ">
                <span>15Y Projected Growth</span>               
              </div>
            </div>

            <div className=" flex justify-between gap-5">
              <div className=" w-full h-full text-[#0A0A0A] flex flex-col justify-evenly gap-5">

                <div className="flex justify-between  ">
                  <span className="flex items-center gap-1 web-b-2 ">
                    Yield
                    <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                  </span>
                  <span className="text-[17px] leading-[28px] tracking-[1%]">
                    AED 000,000,000
                  </span>
                </div>

                <div className="w-full border-05p"></div>

                <div className="flex justify-between  ">
                  <span className="flex items-center gap-1 web-b-2 ">
                    Growth
                    <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                  </span>
                  <span className="text-[17px] leading-[28px] tracking-[1%]">
                    AED 000,000,000
                  </span>
                </div>

                <div className="w-full border-05p"></div>

                <div className="flex justify-between ">
                  <span className="flex items-center gap-1 web-b-2 ">
                   ROI
                    <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                  </span>
                  <span className="text-[17px] leading-[28px] tracking-[1%]">
                    AED 000,000,000
                  </span>
                </div>

                <div className="w-full border-05p"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PortFolioListDetailsChart;