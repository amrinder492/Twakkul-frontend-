import PortfolioPropertyCard from "@/components/Portfolio/PortfolioPropertyCard";
import CustomChart from "@/components/Portfolio/CustomChart";
// import PortfolioNavbar from '@/components/Portfolio/PortfolioNavbar'
import React from "react";

const data = [
  { year: 2002, value: 10 },
  { year: 2003, value: 35 },
  { year: 2004, value: 8 },
  { year: 2005, value: 35 },
  { year: 2006, value: 20 },
  { year: 2007, value: 35 },
  { year: 2008, value: 50 },
  { year: 2009, value: 18 },
  { year: 2010, value: 22 },
];

const page = () => {
  return (
    <div>
      <div className="w-full lg:h-[120px] h-24 flex items-center bg-g2 ">
        <div className=" bg-[url('/icons/navLines.svg')] bg-repeat-x w-full h-full px-9 flex items-center ">
          <div className="w-full h-full  md:h-[34px] flex justify-between items-center flex-wrap text-white">
            <h3 className="web-h-2 ">ALL INVESTMENTS</h3>
            <div className="flex gap-4 items-center">
              <h3 className="web-h-2 pt-1">AED</h3>
              <h2 className="text-[30px] md:text-[48px] leading-[28px] tracking-[2%] font-SeoulNamsan">
                32,695,795
              </h2>
            </div>
            <div className="flex items-center">
              <img src="/icons/upArrow.svg" alt="upArrow" className="h-5 w-5" />
              <h3 className="web-h-2 text-[#FFE6E6]">
                AED 6,123,456 (14.90%) YoY
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* <PortfolioNavbar/>   */}
      <div className="bg-white  max-w- [1440px] mx-auto w-full h-full md:h-[420px] p-3 md:p-9 flex flex-shrink max-md:flex-wrap gap-6 overflow-auto no-scrollbar">
        {/* // First  */}
        <div className="w-[440px] h-[348px] min-w-[352px] max-md:w-full xl:w-1/3 rounded-lg border-1p p-6 flex flex-col gap-6 ">
          <div className="h-[300px] max-md:max-w-[392px] w-full max-md:w-full flex flex-col gap-5 ">
            <div className="w-full flex flex-col gap-2 pt-4">
              <span className="font-PenumbraSansStd h-2b text-[#AD0505]">
                Current Portfolio
              </span>
              <div className="border border-[#D8DCE0]"></div>
            </div>
            <div className="flex flex-col w-full gap-3">
              <div className="flex justify-between w-full text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]">
                <h3 className="web-b-2">Off Plan Properties</h3>
                <h3></h3>
                <h3 className="web-h-3">4</h3>
              </div>

              <div className="w-full border-dashed border-b"></div>

              <div className="flex justify-between text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]">
                <h3 className="web-b-2">Ready Properties</h3>
                <h3></h3>
                <h3 className="web-h-3">3</h3>
              </div>

              <div className="w-full border-dashed border-b"></div>

              <div className="flex justify-between">
                <h3 className="flex items-center gap-[6px] web-b-2">
                  Initial Investment
                  <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                </h3>
                <div className="flex max-w-[135px] w-full justify-between">
                  <h3 className="web-h-3">AED</h3>
                  <h3 className="web-h-3 text-right">135,000</h3>
                </div>
              </div>

              <div className="w-full border-dashed border-b"></div>

              <div className="flex justify-between text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]">
                <h3 className="flex items-center gap-[6px] web-b-2">
                  LIF Growth
                  <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                </h3>
                <div className="flex max-w-[135px] w-full justify-between">
                  <h3 className="web-h-3">AED</h3>
                  <h3 className="web-h-3 text-right">4,239,795</h3>
                </div>
              </div>

              <div className="w-full border-dashed border-b"></div>

              <div className="flex justify-between text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]">
                <h3 className="flex gap-[6px] items-center web-b-2">
                  Current
                  <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                </h3>
                <div className="flex max-w-[230px] min-w-[20] w-full justify-between">
                  <span className="flex gap-2 items-center">
                    14.90%
                    <img
                      src="/icons/triangle.svg"
                      alt="triangle"
                      className="h-4 w-4"
                    />
                  </span>
                  <h3 className="-ml-5 web-h-3">AED</h3>
                  <h3 className="web-h-3 text-right">4,239,795</h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-xl:w-[440px] h-[348px] xl:w-1/3 min-w-[352px] max-md:w-full rounded-lg border-1p p-6 flex flex-col gap-6">
          <div className="h-[300px] max-md:max-w-[392px] w-full flex flex-col gap-5 text-[#0A0A0A] ">
            <div className="w-full flex flex-col gap-2 pt-4">
              <span className="font-PenumbraSansStd h-2b text-[#AD0505]">
                ROI
              </span>
              <div className="border border-[#D8DCE0]"></div>
            </div>
            <div className="flex flex-col gap-3">
              {/* <div className="flex justify-between text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]">
                  <h3>Yeild</h3>
                  <h3></h3>
                  <h3>4</h3>
                </div> */}
              <div className="flex justify-between">
                <h3 className="flex items-center gap-[6px] web-b-2">
                  Yeild
                  <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                </h3>
                <div className="flex max-w-[135px] w-full justify-between">
                  <h3 className="web-h-3">AED</h3>
                  <h3 className="web-h-3 text-right">135,000</h3>
                </div>
              </div>

              <div className="w-full border-dashed border-b"></div>

              {/* <div className="flex justify-between text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]">
                  <h3>Ready Properties</h3>
                  <h3></h3>
                  <h3>3</h3>
                </div> */}
              <div className="flex justify-between text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]">
                <h3 className="flex items-center gap-[6px] web-b-2">
                  Growth
                  <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                </h3>
                <div className="flex max-w-[135px] w-full justify-between">
                  <h3 className="web-h-3">AED</h3>
                  <h3 className="web-h-3 text-right">135,000</h3>
                </div>
              </div>

              <div className="w-full border-dashed border-b"></div>

              <div className="flex justify-between text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]">
                <h3 className="flex gap-2 web-b-2">
                  Management Fees
                  {/* <img src="/icons/info.svg" alt="info" /> */}
                </h3>
                <div className="flex max-w-[135px] w-full justify-between">
                  <h3 className="web-h-3">AED</h3>
                  <h3 className="web-h-3 text-right">936,123,456</h3>
                </div>
              </div>

              <div className="w-full border-dashed border-b"></div>

              <div className="flex justify-between text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]">
                <h3 className="flex gap-2 web-b-2">
                  Community Fees
                  {/* <img src="/icons/info.svg" alt="info" /> */}
                </h3>
                <div className="flex max-w-[135px] w-full justify-between">
                  <h3 className="web-h-3">AED</h3>
                  <h3 className="web-h-3 text-right">936,123,456</h3>
                </div>
              </div>

              <div className="w-full border-dashed border-b"></div>

              <div className="flex justify-between">
                <h3 className="flex items-center gap-[6px] web-b-2">
                  5Y ROI
                  <img src="/icons/info.svg" alt="info" className="h-4 w-4" />
                </h3>
                <div className="flex max-w-[220px] w-full justify-between">
                  <span className="flex gap-2 items-center">
                    22.6%
                    <img src="/icons/triangle.svg" alt="triangle" className="h-3 w-3"/>
                  </span>
                  <h3 className="web-h-3">AED</h3>
                  <h3 className="web-h-3 text-right">136,123,456</h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-xl:w-[440px] xl:w-1/3 h-[348px] min-w-[352px] max-md:w-full rounded-lg border-1p p-6 pt-10 flex flex-col gap-6 pl-0">
          {/* <div className="h-[300px] max-w-[392px] w-full flex flex-col gap-5 text-[#0A0A0A] flex-shrink -ml-3"> */}
          <CustomChart data={data} />
          {/* </div> */}
        </div>
      </div>

      <div className="bg-[#F4F3EF] h-full  w-full px-7 py-9 flex flex-col gap-9">
        <div className="h-11 pt-3 flex flex-col gap-3 font-PenumbraSansStd text-[18px]  leading-[21px] tracking-[5%] text-[#AD0505]">
          <h3>Your Investments</h3>
          <div className="w-full border-05p"></div>
        </div>

        <div className="w-full flex flex-wrap justify-center gap-8">
          <PortfolioPropertyCard arrow={false} />
          <PortfolioPropertyCard arrow={false} />
          <PortfolioPropertyCard arrow={false} />
          <PortfolioPropertyCard arrow={false} />
        </div>
      </div>
    </div>
  );
};

export default page;
