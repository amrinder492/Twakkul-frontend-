'use client';

import React, { useState } from 'react'
import InvestmentChart from './InvestmentChart'
// import InvestmentCalculator from './InvestmentCalculator'

const PopUpReturnOnInvestment = () => {

    const [unitPrice, setUnitPrice] = useState(1000000);
    const initialInvestment = 500000
    const [years, setYears] = useState(15);

    const yieldValue = initialInvestment * 0.05 * years; // 5% annual yield
    const growthValue = initialInvestment * (1 + 0.08) ** years; // 8% growth rate
    const roiValue = yieldValue + growthValue;


    return (
        <div className='bg-[#F4F3EF] py-3 md:py-7 pb-5 md:pb-14 px-3 md:px-9 pt-6 md:pt-11 rounded-lg h-fit w-full'>

            <div className="  h-full w-full flex flex-col gap-9 ">

                {/* //  Heading   */}
                <div className="w-full h-[28px] flex-c gap-2 ">
                    <h4 className='uppercase text-[#AD0505] font-PenumbraSansStd h-2b text-left '>
                        return on Investment</h4>
                    <div className="border-05p w-full"></div>

                </div>

                <div className="w-full flex max-lg:flex-wrap justify-between gap-12">

                    <div className="w-full lg:w-1/2 flex flex-col justify-between gap-12">

                        {/* Unit Price Slider */}
                        <div className="w-full h-fit">
                            <div className="text-[#0A0A0A] max-h-[122px] w-full flex flex-col gap-4 md:gap-6 justify-between">
                                <div className="flex justify-between text-[19px] leading-[27px] tracking-[1%]">
                                    <span>Unit Price</span>
                                    <span className="leading-[28px] tracking-[3%]">AED {unitPrice.toLocaleString()}</span>
                                </div>
                                <input
                                    type="range"
                                    min="500000"
                                    max="5000000"
                                    value={unitPrice}
                                    onChange={(e) => setUnitPrice(Number(e.target.value))}
                                    className="w-full h-1 accent-[#AD0505] bg-red-200 outline-none border-none shadow-none"
                                />
                                <div className="flex justify-between text-[19px] leading-[27px] tracking-[1%] ">
                                    <span>Initial Investment</span>
                                    <span className="leading-[28px] tracking-[3%]">AED {initialInvestment.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>

                        <div className=" w-full flex flex-col justify-between gap-3">
                            <div className=" w-full flex flex-col justify-between gap-3">
                                <div className="flex justify-between web-h-2 align-bottom ">
                                    <span>Projected Growth</span>
                                    <select
                                        value={years}
                                        onChange={(e) => setYears(Number(e.target.value))}
                                        className="text-[#AD0505] text-[17px] leading-[24px] outline-none bg-transparent h-7"
                                    >
                                        {[5, 10, 15, 20].map((year) => (
                                            <option key={year} value={year} className='text-[12px] border-none pl-1'>{year} Years</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className=" flex justify-between gap-5">
                                {/* Calculated Results */}
                                <div className="w-full h-full text-[#0A0A0A] flex flex-col justify-between gap-2 md:gap-5">
                                    <div className="w-full border-05p"></div>

                                    <div className="flex justify-between py-2 ">
                                        <span className='flex items-center gap-1 web-b-2'>
                                            Yield
                                            <img src="/icons/info.svg" alt="info" className='h-4 w-4' />
                                        </span>
                                        <span className='web-h-3'>AED {yieldValue.toLocaleString()}</span>
                                    </div>

                                    <div className="w-full border-05p"></div>

                                    <div className="flex justify-between py-2 ">
                                        <span className='flex items-center gap-1 web-b-2'>
                                            Growth
                                            <img src="/icons/info.svg" alt="info" className='h-4 w-4' />
                                        </span>
                                        <span className='web-h-3'>AED  {growthValue.toLocaleString()}</span>
                                    </div>

                                    <div className="w-full border-05p"></div>

                                    <div className="flex justify-between py-2 ">
                                        <span className='flex items-center gap-1 web-b-2 '>
                                            15 Year ROI
                                            <img src="/icons/info.svg" alt="info" className='h-4 w-4' />
                                        </span>
                                        <span className='web-h-3'>AED {roiValue.toLocaleString()}</span>
                                    </div>

                                    <div className="w-full border-05p"></div>

                                    <div className="flex justify-between gap-3 h-7 w-full">
                                        <span className='web-h-2 text-[#0A0A0A] max-w-[413px]'>
                                            Property Sales Analytics</span>
                                        <span className="flex items-center gap-3 ">
                                            3
                                            <img src="/icons-svg/SVG-General/lock.svg" alt="lock" className='h-5 w-full' />
                                            <img src="/icons/rightArrowGrey.svg" alt="arrow" className='h-3 w-[7px]' />
                                        </span>
                                    </div>

                                    <div className="w-full border-05p"></div>

                                </div>
                            </div>
                        </div>

                    </div>

                    {/* // Chart  */}
                    <div className="w-full lg:w-1/2 h-full flex-c justify-between">
                        <InvestmentChart />

                        {/* Disclaimer */}
                        <div className="h-[95px] text-left">
                            <p className='text-[#0A0A0A] web-h-5'>Disclaimer</p>
                            <p className='text-[#717375] web-b-3'>Lorem Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default PopUpReturnOnInvestment
