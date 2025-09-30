import React from "react";

const Page = () => {
  return (
    <div className="bg-white px-12 pt-6 pb-9 flex-c gap-4 rounded-[4px] border-1p ">
      {/* // heading */}
      <div className="w-full flex flex-col gap-2">
        <div className="flex justify-between w-full pt-4 items-center">
          <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">
            Income Statement
          </h2>
          <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
            {/* This Week */}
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

      <div className="flex-c gap-7">
        {/* // first row */}
        <div className="w-full flex-c gap-3">
          <div className="w-full flex justify-between items-center">
            <h4 className="web-b-2 text-0a">Net Revenue</h4>
            <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
              <h4>AED</h4>
              <h4>100,999,249,000</h4>
            </div>
          </div>
          <div className="w-full border-05p"></div>
          <div className="w-full H-[27px] flex justify-between items-center">
            <h4 className="web-b-2 text-0a">Cost of Goods Sold</h4>
            <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
              <h4>AED</h4>
              <h4>100,999,249,000</h4>
            </div>
          </div>
          <div className="w-full border-05p"></div>
          <div className="w-full H-[27px] flex justify-between items-center">
            <h4 className="web-h-3 text-0a">Gross Profit / Loss</h4>
            <div className="w-fit flex gap-3 items-center web-h-3 text-0a text-right">
              <h4>AED</h4>
              <h4>100,999,249,000</h4>
            </div>
          </div>
          <div className="w-full border-05p"></div>
        </div>

        {/* // second row */}
        <div className="w-full flex-c gap-3">
          <div className="w-full H-[27px] flex justify-between items-center">
            <h4 className="web-b-2 text-0a">Operating Expenses</h4>
            <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
              <h4>AED</h4>
              <h4>100,999,249,000</h4>
            </div>
          </div>
          <div className="w-full border-05p"></div>
          <div className="w-full H-[27px] flex justify-between items-center">
            <h4 className="web-b-2 text-0a">Other Income / Expenses</h4>
            <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
              <h4>AED</h4>
              <h4>100,999,249,000</h4>
            </div>
          </div>
          <div className="w-full border-05p"></div>
          <div className="w-full H-[27px] flex justify-between items-center">
            <h4 className="web-b-2 text-0a">
              Depreciation and amortization expenses
            </h4>
            <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
              <h4>AED</h4>
              <h4>100,999,249,000</h4>
            </div>
          </div>
          <div className="w-full border-05p"></div>
          <div className="w-full H-[27px] flex justify-between items-center">
            <h4 className="web-h-3 text-0a">Pre Tax Income / Loss (EBIT)</h4>
            <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
              <h4>AED</h4>
              <h4 className="web-h-3">100,999,249,000</h4>
            </div>
          </div>
          <div className="w-full border-05p"></div>
        </div>

        {/* // thrid row */}
        <div className="w-full flex-c gap-3">
          <div className="w-full H-[27px] flex justify-between items-center">
            <h4 className="web-b-2 text-0a">Interest</h4>
            <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
              <h4>AED</h4>
              <h4>100,999,249,000</h4>
            </div>
          </div>
          <div className="w-full border-05p"></div>
          <div className="w-full H-[27px] flex justify-between items-center">
            <h4 className="web-b-2 text-0a">Tax</h4>
            <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
              <h4>AED</h4>
              <h4>100,999,249,000</h4>
            </div>
          </div>
          <div className="w-full border-05p"></div>
          <div className="w-full H-[27px] flex justify-between items-center">
            <h4 className="web-h-2 text-0a">Net Profit / Loss</h4>
            <div className="w-fit flex gap-9 items-center web-h-2 text-0a text-right">
              <h4>AED</h4>
              <h4>100,999,249,000</h4>
            </div>
          </div>
          {/* <div className="w-full border-05p"></div> */}
        </div>
      </div>
    </div>
  );
};

export default Page;
