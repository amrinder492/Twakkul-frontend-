"use client";

import React, { useState } from "react";
import InvestmentChart from "./InvestmentChart";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
// import InvestmentCalculator from './InvestmentCalculator'

const ChartsDetailPage = () => {
  const [unitRange, setUnitRange] = useState([500000, 2500000]);
  const initialInvestment = 500000;
  const [years, setYears] = useState(15);

  const yieldValue = initialInvestment * 0.05 * years; // 5% annual yield
  const growthValue = initialInvestment * (1 + 0.08) ** years; // 8% growth rate
  const roiValue = yieldValue + growthValue;

  return (
    <div className="bg-[#F4F3EF] lg:max-h-[1080px] h-full w-full max-w-[1440px] py-[48px] px-4 lg:px-9 mx-auto">
      <div className="w-full lg:max-h-[986px] h-full py-4 xl:px-[164px] px-4 flex flex-col gap-9 ">
        {/* //  Heading   */}
        <div className="w-full pt-2 h-[28px] flex-c gap-3 ">
          <h4 className="uppercase text-[#AD0505] font-PenumbraSansStd h-2b ">
            return on Investment
          </h4>
          <div className="border-05p w-full"></div>
        </div>

        {/* // Chart  */}
        <div className="w-full h-full">
          <InvestmentChart />
        </div>

        {/* Unit Price Slider */}
        <div className="w-full h-fit flex flex-col gap-6">
          <div className="text-[#0A0A0A] max-h-[122px] w-full flex flex-col gap-6 justify-between">
            <div className="flex justify-between web-b-1">
              <span>Unit Price</span>
              <span className="web-h-2">AED {unitRange[1]}</span>
            </div>
          </div>
          <RangeSlider
            min={500000}
            max={5000000}
            step={1000}
            defaultValue={[50000, 2500000]}
            onInput={(value) => {
              setUnitRange(value);
            }}
          />
          <style>
            {`
              .range-slider__track {
              background-color: #fecaca !important;
              height: 4px !important;
            }
            .range-slider__range {
              background-color: #AD0505 !important;
            }
            .range-slider__thumb {
              background-color: #FFFFFF !important; /* White thumb */
              border: 1px solid #AD0505 !important;  /* Border color matches the bg */
              height: 18px !important;
              width: 18px !important;
              border-radius: 50% !important;
            `}
          </style>
          <div className="flex justify-between web-b-1 ">
            <div className="flex items-center gap-[6px]">
            <span>Initial Investment</span>
            <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
            </div>
            <span className="web-h-2">AED {unitRange[0]}</span>
          </div>
        </div>

        {/* Projected Growth */}
        <div className="w-full h-full flex max-lg:flex-wrap justify-between gap-[72px] pt-6">
          <div className="min-w-[324px] w-full">
            <div className=" w-full flex-c gap-3">
              <div className="flex justify-between web-h-2 align-bottom ">
                <span>Projected Growth</span>
                <select
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="text-[#AD0505] text-[17px] leading-[24px] outline-none bg-transparent h-7"
                >
                  {[5, 10, 15, 20].map((year) => (
                    <option
                      key={year}
                      value={year}
                      className="text-[12px] border-none"
                    >
                      {year} Years
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-full border-05p"></div>
            </div>

            <div className=" flex justify-between gap-5">
              {/* Calculated Results */}
              <div className=" w-full h- [225px] h-full pt-6 text-[#0A0A0A] flex flex-col justify-evenly gap-6 ">
                {/* <div className="w-full border-05p"></div> */}

                <div className="flex justify-between py-2 ">
                  <span className="flex items-center gap-1 web-b-2">
                    Yield
                    <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                  </span>
                  <span className="web-h-3">
                    AED {yieldValue.toLocaleString()}
                  </span>
                </div>

                <div className="w-full border-05p"></div>

                <div className="flex justify-between py-2 ">
                  <span className="flex items-center gap-1 web-b-2">
                    Growth
                    <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                  </span>
                  <span className="web-h-3">
                    AED {growthValue.toLocaleString()}
                  </span>
                </div>

                <div className="w-full border-05p"></div>

                <div className="flex justify-between py-2 ">
                  <span className="flex items-center gap-1 web-b-2">
                    15 Year ROI
                    <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                  </span>
                  <span className="web-h-3">
                    AED {roiValue.toLocaleString()}
                  </span>
                </div>

                <div className="w-full border-05p"></div>
              </div>
            </div>
          </div>

          {/* Locked Sections */}
          <div className=" w-full min-w-[324px]  h-[265px] flex flex-col gap-4">
            <div className="h-[128px]  flex flex-col gap-6">
              <div className="flex justify-between gap-3 h-7 w-full">
                <span className="text-[19px] text-[#0A0A0A] max-w-[413px]">
                  Investment Calculator
                </span>
                <span className="flex items-center gap-3 ">
                  3
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Lock.svg"
                    alt="lock"
                    className="h-5 w-5"
                  />
                  <img
                    src="/icons/rightArrowGrey.svg"
                    alt="arrow"
                    className="h-3 w-[7px]"
                  />
                </span>
              </div>

              <div className="w-full border-05p"></div>

              <div className="flex justify-between gap-3 h-7 w-full">
                <span className="text-[19px] text-[#0A0A0A] max-w-[413px]">
                  Property Sales Analytics
                </span>
                <span className="flex items-center gap-3 ">
                  3
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Lock.svg"
                    alt="lock"
                    className="h-5 w-full"
                  />
                  <img
                    src="/icons/rightArrowGrey.svg"
                    alt="arrow"
                    className="h-3 w-[7px]"
                  />
                </span>
              </div>

              <div className="w-full border-05p"></div>
            </div>

            {/* Disclaimer */}
            <div className="h-[95px] ">
              <p className="web-h-5 text-[#0A0A0A]">
                Disclaimer
              </p>
              <p className="web-b-3 text-[#717375]">
                Lorem Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                sed do eiusmod tempor incididunt ut labore et dolore magna
                aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                ullamco laboris.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartsDetailPage;
