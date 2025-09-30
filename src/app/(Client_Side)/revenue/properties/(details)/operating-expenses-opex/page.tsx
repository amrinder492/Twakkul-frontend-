import React from 'react'

const Page = () => {
    return (
        <div className='bg-white px-12 pt-6 pb-9 flex-c gap-5 rounded-[4px] border-1p '>

            {/* // heading */}
            <div className="flex flex-col w-full gap-2">
                <div className="flex justify-between w-full pt-4">
                    <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">
                    Operating Expenses (OPEX)
                    </h2>
                    <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
                        {/* This Week */}
                        <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px]">
                            <option className='text-[12px] border-none outline-none'>This Year</option>
                            <option className='text-[12px] border-none outline-none'>Next Year</option>

                        </select>
                        <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' />
                    </span>
                </div>
                <div className="border-05p w-full"></div>
            </div>

            <div className="w-full h-[27px] flex justify-between items-center">
                <h4 className='web-h-2 text-0a'>Total OPEX</h4>
                <div className="w-fit flex gap-9 items-center web-h-2 text-0a text-right">
                    <h4>AED</h4>
                    <h4>100,999,249,000</h4>
                </div>
            </div>

            <div className="w-full flex-c gap-7">

                {/* // first row */}
                <div className="w-full flex-c gap-3">
                <div className="w-full border-05p"></div>
                    <div className="w-full H-[27px] flex justify-between items-center">
                        <h4 className='web-b-2 text-0a'>Compliance</h4>
                        <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
                            <h4>AED</h4>
                            <h4>100,999,249,000</h4>
                        </div>
                    </div>
                    <div className="w-full border-05p"></div>
                    <div className="w-full H-[27px] flex justify-between items-center">
                        <h4 className='web-b-2 text-0a'>Travel and Vehicle Expenses</h4>
                        <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
                            <h4>AED</h4>
                            <h4>100,999,249,000</h4>
                        </div>
                    </div>
                    <div className="w-full border-05p"></div>
                    <div className="w-full H-[27px] flex justify-between items-center text-[#01407E]">
                        <h4 className='web-h-3'>General</h4>
                        <div className="w-fit flex gap-3 items-center web-b-2 text-right">
                            <h4 className='web-h-3'>AED</h4>
                            <h4 className='web-h-3'>100,999,249,000</h4>
                        </div>
                    </div>
                    <div className="w-full border-05p"></div>
                </div>

                {/* // Second row */}
                <div className="w-full flex-c gap-3">
                    <div className="w-full H-[27px] flex justify-between items-center">
                        <h4 className='web-b-2 text-0a'>Marketing and Advertising</h4>
                        <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
                            <h4>AED</h4>
                            <h4>100,999,249,000</h4>
                        </div>
                    </div>
                    <div className="w-full border-05p"></div>
                    <div className="w-full H-[27px] flex justify-between items-center">
                        <h4 className='web-b-2 text-0a'>Broker Fees</h4>
                        <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
                            <h4>AED</h4>
                            <h4>100,999,249,000</h4>
                        </div>
                    </div>
                    <div className="w-full border-05p"></div>
                    <div className="w-full H-[27px] flex justify-between items-center text-[#01407E]">
                        <h4 className='web-h-3 '>Selling</h4>
                        <div className="w-fit flex gap-3 items-center web-b-2 text-right">
                            <h4 className='web-h-3'>AED</h4>
                            <h4 className='web-h-3'>100,999,249,000</h4>
                        </div>
                    </div>
                    <div className="w-full border-05p"></div>
                </div>

                {/* // third row */}
                <div className="w-full flex-c gap-3">
                    <div className="w-full H-[27px] flex justify-between items-center">
                        <h4 className='web-b-2 text-0a'>Staff Residency, Medical Insurance and EID Cost</h4>
                        <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
                            <h4>AED</h4>
                            <h4>100,999,249,000</h4>
                        </div>
                    </div>
                    <div className="w-full border-05p"></div>
                    <div className="w-full H-[27px] flex justify-between items-center">
                        <h4 className='web-b-2 text-0a'>Staff Salaries</h4>
                        <div className="w-fit flex gap-3 items-center web-b-2 text-0a text-right">
                            <h4>AED</h4>
                            <h4>100,999,249,000</h4>
                        </div>
                    </div>
                    <div className="w-full border-05p"></div>
                    <div className="w-full H-[27px] flex justify-between items-center text-[#01407E]">
                        <h4 className='web-h-3 '>Selling</h4>
                        <div className="w-fit flex gap-3 items-center web-b-2 text-right">
                            <h4 className='web-h-3'>AED</h4>
                            <h4 className='web-h-3'>100,999,249,000</h4>
                        </div>
                    </div>
                    {/* <div className="w-full border-05p"></div> */}
                </div>
            </div>

        </div>
    )
}

export default Page
