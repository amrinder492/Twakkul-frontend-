import IncomeTrendsEarnnings from "@/components/Developer/charts/IncomeTrendsEarnnings"

const Page = () => {

  return (
    <div className='flex-c w-full bg-white'>

        <div className="w-full bg-white flex-c gap-5 pt-6 pb-6 px-12  rounded-[4px] ">
          <IncomeTrendsEarnnings />
        </div>

        <div className="w-full bg-white flex-c gap-5 pt-6 pb-5 px-12  rounded-[4px]">
          {/* // heading */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between pt-4">
              <h2 className="md:text-lg h-2b text-[#01407E] ">
                Cumulative Income
              </h2>
              <span className="md:text-[17px] text-[15px] leading-[21px] tracking-[-0.05em] text-0a flex gap-3 items-center align-bottom">
                <h4 className="text-[#01407E]">This Week</h4>
                {/* This Week */}
                {/* <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px]">
                                <option className='text-[12px] border-none outline-none'>This Week</option>
                                <option className='text-[12px] border-none outline-none'>Next Week</option>

                            </select>
                            <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' /> */}
              </span>
            </div>
            <div className="border-05p"></div>
          </div>

          <div className="w-full flex-c gap-3">

            <div className="w-full h-7 flex justify-between items-center ">
              <div className="w-fit web-b-2">
                <h4>Gross Revenue</h4>
              </div>
              <div className="w-fit flex gap-9 items-center">
                <div className="w-fit flex items-center gap-3 ">
                  <h4 className='web-b-2'>AED</h4>
                  <h4 className='web-b-2'>100,999,249,000</h4>
                </div>
                <div className="w-fit flex items-center gap-2 ">
                  {/* <img src="/icons/triangle.svg" alt="icon" className='rotate-180'/> */}
                  <img src="/icons/triangleGreen.svg" alt="icon w-[14px] h-3" />
                  <h4 className='web-b-2'>22.6% YoY</h4>
                </div>
              </div>
            </div>

            <div className="w-full border-05p "></div>

            <div className="w-full h-7 flex justify-between items-center ">
              <div className="w-fit web-b-2">
                <h4>Net Revenue</h4>
              </div>
              <div className="w-fit flex gap-9 items-center">
                <div className="w-fit flex items-center gap-3 ">
                  <h4 className='web-b-2'>AED</h4>
                  <h4 className='web-b-2'>100,999,249,000</h4>
                </div>
                <div className="w-fit flex items-center gap-2 ">
                  <img src="/icons/triangle.svg" alt="icon" className='rotate-180 w-[14px] h-3' />
                  {/* <img src="/icons/triangleGreen.svg" alt="icon " className='w-[14px] h-3'  /> */}
                  <h4 className='web-b-2'>22.6% YoY</h4>
                </div>
              </div>
            </div>

            <div className="w-full border-05p "></div>

            <div className="w-full h-7 flex justify-between items-center ">
              <div className="w-fit web-b-2">
                <h4>Gross Profit</h4>
              </div>
              <div className="w-fit flex gap-9 items-center">
                <div className="w-fit flex items-center gap-3 ">
                  <h4 className='web-b-2'>AED</h4>
                  <h4 className='web-b-2'>100,999,249,000</h4>
                </div>
                <div className="w-fit flex items-center gap-2 ">
                  <img src="/icons/triangle.svg" alt="icon" className='rotate-180 w-[14px] h-3' />
                  {/* <img src="/icons/triangleGreen.svg" alt="icon " className='w-[14px] h-3'  /> */}
                  <h4 className='web-b-2'>22.6% YoY</h4>
                </div>
              </div>
            </div>

            <div className="w-full border-05p "></div>

            <div className="w-full h-7 flex justify-between items-center ">
              <div className="w-fit web-b-2">
                <h4>Operating Profit</h4>
              </div>
              <div className="w-fit flex gap-9 items-center">
                <div className="w-fit flex items-center gap-3 ">
                  <h4 className='web-b-2'>AED</h4>
                  <h4 className='web-b-2'>100,999,249,000</h4>
                </div>
                <div className="w-fit flex items-center gap-2 ">
                  <img src="/icons/triangle.svg" alt="icon" className='rotate-180 w-[14px] h-3' />
                  {/* <img src="/icons/triangleGreen.svg" alt="icon " className='w-[14px] h-3'  /> */}
                  <h4 className='web-b-2'>22.6% YoY</h4>
                </div>
              </div>
            </div>

            <div className="w-full border-05p "></div>

          </div>

        </div>

        <div className="w-full bg-white flex-c gap-5 pt-6 pb-5 px-12  rounded-[4px] ">
          {/* // heading */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between pt-4">
              <h2 className="md:text-lg h-2b text-[#01407E] ">
                CUMULATIVE Expenses
              </h2>
              <span className="md:text-[17px] text-[15px] leading-[21px] tracking-[-0.05em] text-0a flex gap-3 items-center align-bottom">
                <h4 className="text-[#01407E]">This Week</h4>
              </span>
            </div>
            <div className="border-05p"></div>
          </div>

          <div className="w-full flex-c gap-3">

            <div className="w-full h-7 flex justify-between items-center ">
              <div className="w-fit web-b-2">
                <h4>Capital Expenditure</h4>
              </div>
              <div className="w-fit flex gap-9 items-center">
                <div className="w-fit flex items-center gap-3 ">
                  <h4 className='web-b-2'>AED</h4>
                  <h4 className='web-b-2'>100,999,249,000</h4>
                </div>
                <div className="w-fit flex items-center gap-2 ">
                  {/* <img src="/icons/triangle.svg" alt="icon" className='rotate-180'/> */}
                  <img src="/icons/triangleGreen.svg" alt="icon w-[14px] h-3" />
                  <h4 className='web-b-2'>22.6% YoY</h4>
                </div>
              </div>
            </div>

            <div className="w-full border-05p "></div>

            <div className="w-full h-7 flex justify-between items-center ">
              <div className="w-fit web-b-2">
                <h4>Operating Expenses</h4>
              </div>
              <div className="w-fit flex gap-9 items-center">
                <div className="w-fit flex items-center gap-3 ">
                  <h4 className='web-b-2'>AED</h4>
                  <h4 className='web-b-2'>100,999,249,000</h4>
                </div>
                <div className="w-fit flex items-center gap-2 ">
                  {/* <img src="/icons/triangle.svg" alt="icon" className='rotate-180 w-[14px] h-3' /> */}
                  <img src="/icons/triangleGreen.svg" alt="icon " className='w-[14px] h-3' />
                  <h4 className='web-b-2'>22.6% YoY</h4>
                </div>
              </div>
            </div>

            <div className="w-full border-05p "></div>

            <div className="w-full h-7 flex justify-between items-center ">
              <div className="w-fit web-b-2">
                <h4>Cost of Goods Sold</h4>
              </div>
              <div className="w-fit flex gap-9 items-center">
                <div className="w-fit flex items-center gap-3 ">
                  <h4 className='web-b-2'>AED</h4>
                  <h4 className='web-b-2'>100,999,249,000</h4>
                </div>
                <div className="w-fit flex items-center gap-2 ">
                  {/* <img src="/icons/triangle.svg" alt="icon" className='rotate-180 w-[14px] h-3' /> */}
                  <img src="/icons/triangleGreen.svg" alt="icon " className='w-[14px] h-3' />
                  <h4 className='web-b-2'>22.6% YoY</h4>
                </div>
              </div>
            </div>

            <div className="w-full border-05p "></div>

          </div>

        </div>

        <div className="w-full bg-white flex-c gap-5 pt-6 pb-6 px-12 rounded-[4px] ">
          {/* // heading */}
          <div className="flex-c gap-2">
            <div className="flex justify-between pt-4">
              <h2 className="md:text-lg h-2b text-[#01407E] ">
                CUMULATIVE Performance
              </h2>
              <span className="md:text-[17px] text-[15px] leading-[21px] tracking-[-0.05em] text-0a flex gap-3 items-center align-bottom ">
                <h4 className="text-[#01407E]">This Week</h4>
              </span>
            </div>
            <div className="border-05p"></div>
          </div>

          <div className="w-full flex-c gap-3">
            <div className="w-full h-7 flex justify-between items-center ">
              <div className="w-fit web-b-2 text-0a">
                <h4>Gross Profit Margin</h4>
              </div>
              <div className="w-fit flex gap-9 items-center">
                <div className="w-fit flex items-center gap-9 ">
                  {/* <h4 className='web-h-2'>AED</h4> */}
                  <h4 className='web-b-2'>00%</h4>
                </div>
                <div className="w-fit flex items-center gap-2 ">
                  {/* <img src="/icons/triangle.svg" alt="icon" className='rotate-180 w-[14px] h-3'/> */}
                  <img src="/icons/triangleGreen.svg" alt="icon " className='w-[14px] h-3' />
                  <h4 className='web-b-2'>22.6% YoY</h4>
                </div>
              </div>
            </div>

            <div className="w-full border-05p "></div>

            <div className="w-full h-7 flex justify-between items-center ">
              <div className="w-fit web-b-2 text-0a">
                <h4>Operating Profit Margin </h4>
              </div>
              <div className="w-fit flex gap-9 items-center">
                <div className="w-fit flex items-center gap-9 ">
                  {/* <h4 className='web-h-2'>AED</h4> */}
                  <h4 className='web-b-2'>00%</h4>
                </div>
                <div className="w-fit flex items-center gap-2 ">
                  {/* <img src="/icons/triangle.svg" alt="icon" className='rotate-180 w-[14px] h-3'/> */}
                  <img src="/icons/triangleGreen.svg" alt="icon " className='w-[14px] h-3' />
                  <h4 className='web-b-2'>22.6% YoY</h4>
                </div>
              </div>
            </div>

            <div className="w-full border-05p "></div>

            <div className="w-full h-7 flex justify-between items-center ">
              <div className="w-fit web-b-2 text-0a">
                <h4>Return on Investment (ROI)</h4>
              </div>
              <div className="w-fit flex gap-9 items-center">
                <div className="w-fit flex items-center gap-9 ">
                  {/* <h4 className='web-h-2'>AED</h4> */}
                  <h4 className='web-b-2'>00%</h4>
                </div>
                <div className="w-fit flex items-center gap-2 ">
                  {/* <img src="/icons/triangle.svg" alt="icon" className='rotate-180 w-[14px] h-3'/> */}
                  <img src="/icons/triangleGreen.svg" alt="icon " className='w-[14px] h-3' />
                  <h4 className='web-b-2'>22.6% YoY</h4>
                </div>
              </div>
            </div>

            <div className="w-full border-05p "></div>

            <div className="w-full h-7 flex justify-between items-center ">
              <div className="w-fit web-b-2 text-0a">
                <h4>Internal Rate of Return (IRR)</h4>
              </div>
              <div className="w-fit flex gap-9 items-center">
                <div className="w-fit flex items-center gap-9 ">
                  {/* <h4 className='web-h-2'>AED</h4> */}
                  <h4 className='web-b-2'>00%</h4>
                </div>
                <div className="w-fit flex items-center gap-2 ">
                  {/* <img src="/icons/triangle.svg" alt="icon" className='rotate-180 w-[14px] h-3'/> */}
                  <img src="/icons/triangleGreen.svg" alt="icon " className='w-[14px] h-3' />
                  <h4 className='web-b-2'>22.6% YoY</h4>
                </div>
              </div>
            </div>

            <div className="w-full border-05p "></div>



            <div className="w-full h-7 flex justify-between items-center ">
              <div className="w-fit web-b-2">
                <h4>Avg. Construct Cost SQF</h4>
              </div>
              <div className="w-fit flex gap-8 items-center">
                <div className="w-fit flex items-center gap-8 ">
                  <h4 className='web-b-2'>AED</h4>
                  <h4 className='web-h-2'>100,999,249,000</h4>
                </div>
                <div className="w-fit flex items-center gap-2 ">
                  {/* <img src="/icons/triangle.svg" alt="icon" className='rotate-180 w-[14px] h-3'/> */}
                  <img src="/icons/triangleGreen.svg" alt="icon" className='w-[14px] h-3' />
                  <h4 className='web-b-2'>22.6% YoY</h4>
                </div>
              </div>
            </div>

            <div className="w-full border-05p "></div>

            <div className="w-full h-7 flex justify-between items-center ">
              <div className="w-fit web-b-2">
                <h4>Avg. Profitability SQF</h4>
              </div>
              <div className="w-fit flex gap-8 items-center">
                <div className="w-fit flex items-center gap-8 ">
                  <h4 className='web-b-2'>AED</h4>
                  <h4 className='web-h-2'>100,999,249,000</h4>
                </div>
                <div className="w-fit flex items-center gap-2 ">
                  {/* <img src="/icons/triangle.svg" alt="icon" className='rotate-180 w-[14px] h-3'/> */}
                  <img src="/icons/triangleGreen.svg" alt="icon" className='w-[14px] h-3' />
                  <h4 className='web-b-2'>22.6% YoY</h4>
                </div>
              </div>
            </div>

            <div className="w-full border-05p "></div>



          </div>

        </div>


      </div>
      )
}

      export default Page
