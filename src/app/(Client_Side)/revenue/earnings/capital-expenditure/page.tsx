import React from "react";

const Page = () => {
  return (
    <div className="flex-c gap-2 pb-9 w-full">
      <div className="w-full bg-white flex-c gap-4 pt-6 pb-7 px-12 border-1p rounded-[4px] ">
        {/* // heading */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between pt-4">
            <h2 className="md:text-lg h-2b text-[#01407E] uppercase">
              Cumulative Capital Expenditure
            </h2>
            <span className="md:text-[17px] text-[15px] leading-[21px] tracking-[-0.05em] text-0a flex gap-3 items-center align-bottom">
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

        <div className="w-full flex-c gap-3">
          {Array(15)
            .fill(0)
            .map((_, i) => (
              <React.Fragment key={i}>
                <div className="w-full web-b-2 text-0a flex justify-between items-center ">
                  <h4>Land</h4>
                  <div className="w-fit web-b-2 text-0a flex gap-3 items-center">
                    <h4>AED</h4>
                    <h4>100,999,249,000</h4>
                  </div>
                </div>

                <div className="w-full border-05p"></div>
              </React.Fragment>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Page;
