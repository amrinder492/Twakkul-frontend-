'use client';

import { useState } from 'react';
import { FaLock } from 'react-icons/fa';

export default function InvestmentCalculator() {
  const [unitPrice, setUnitPrice] = useState(1000000);
  const initialInvestment  = 500000
  const [years, setYears] = useState(15);

  const yieldValue = initialInvestment * 0.05 * years; // 5% annual yield
  const growthValue = initialInvestment * (1 + 0.08) ** years; // 8% growth rate
  const roiValue = yieldValue + growthValue;

  return (
    <div className="px-6 h-fit ">

      {/* Unit Price Slider */}
      <div className="h-[122px] w-full flex flex-col gap-6 justify-between">
      <div className="text-[#0A0A0A] h-[122px] w-full flex flex-col gap-6 justify-between">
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
          className="w-full h-1 accent-[#AD0505] bg-red-200"
        />
        <div className="flex justify-between text-[19px] leading-[27px] tracking-[1%] ">
          <span>Initial Investment</span>
          <span className="leading-[28px] tracking-[3%]">AED {initialInvestment.toLocaleString()}</span>
        </div>
      </div>
      
      {/* Initial Investment Slider */}
      {/* <div className="mb-6"> */}
        {/* <div className="flex justify-between text-lg font-semibold">
          <span>Initial Investment</span>
          <span className="text-black">AED {initialInvestment.toLocaleString()}</span>
        </div> */}
        {/* <input
          type="range"
          min="100000"
          max="unitPrice"
          value={initialInvestment}
          onChange={(e) => setInitialInvestment(Number(e.target.value))}
          className="w-full accent-red-600"
        /> */}
      {/* </div> */}
      </div>
      
      {/* Projected Growth */}
      <div className="mb-6 border-b pb-4 max-w-[484px]">
        <div className="flex justify-between text-lg font-semibold">
          <span>Projected Growth</span>
          <select
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="text-red-600 font-bold outline-none"
          >
            {[5, 10, 15, 20].map((year) => (
              <option key={year} value={year}>{year} Years</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className=" flex justify-between gap-5">
      {/* Calculated Results */}
      <div className="mb-6 max-w-[484px] w-full">
        <div className="flex justify-between py-2 text-lg">
          <span>Yield</span>
          <span>AED {yieldValue.toLocaleString()}</span>
        </div>
        <div className="flex justify-between py-2 text-lg">
          <span>Growth</span>
          <span>AED {growthValue.toLocaleString()}</span>
        </div>
        <div className="flex justify-between py-2 text-lg font-bold">
          <span>15 Year ROI</span>
          <span>AED {roiValue.toLocaleString()}</span>
        </div>
      </div>
      
      {/* Locked Sections */}
      <div className="border-t pt-4  max-w-[484px] -mt-7">
        <div className="flex justify-between py-2">
          <span>Investment Calculator</span>
          <span className="flex items-center gap-2"><FaLock /> 3</span>
        </div>
        <div className="flex justify-between py-2">
          <span>Property Sales Analytics</span>
          <span className="flex items-center gap-2"><FaLock /> 3</span>
        </div>
      {/* Disclaimer */}
      <div className="mt-6 text-sm text-gray-500">
        <strong>Disclaimer</strong>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      </div>
      </div>
      
    </div>
    </div>
  );
}
