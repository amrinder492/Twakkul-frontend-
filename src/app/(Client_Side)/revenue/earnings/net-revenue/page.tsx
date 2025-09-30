'use client'

import React, { useState } from 'react'

const Page = () => {

    const [isShow, setIsShow] = useState<number>(0)
    return (
        <div className='flex-c gap-2 pb-9 w-full'>

            {/* // top section */}
            <div className="w-full bg-white flex-c gap-5 pt-6 pb-7 px-12 border-1p rounded-[4px] ">
                {/* // heading */}
                <div className="flex flex-col gap-2">
                    <div className="flex justify-between pt-4">
                        <h2 className="md:text-lg h-2b text-[#01407E] ">
                        Cumulative Net Revenue
                        </h2>
                        <span className="md:text-[17px] text-[15px] leading-[21px] tracking-[-0.05em] text-0a flex gap-3 items-center align-bottom">
                            {/* This Week */}
                            <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px]">
                                <option className='text-[12px] border-none outline-none'>This Week</option>
                                <option className='text-[12px] border-none outline-none'>Next Week</option>

                            </select>
                            <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' />
                        </span>
                    </div>
                    <div className="border-05p"></div>
                </div>

                <div className="w-full flex-c gap-4">

                    <div className="w-full h-7 flex justify-between items-center ">
                        <div className="w-28 web-b-2">
                            <h4>Discounts</h4>
                        </div>
                        <h4>123</h4>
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
                        <div className="w-28 web-b-2">
                            <h4>Cancellations</h4>
                        </div>
                        <h4>123</h4>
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
                        <div className="w-28 web-b-2">
                            <h4>Allowances</h4>
                        </div>
                        <h4>123</h4>
                        <div className="w-fit flex gap-9 items-center">
                            <div className="w-fit flex items-center gap-3 ">
                                <h4 className='web-b-2'>AED</h4>
                                <h4 className='web-b-2'>100,999,249,000</h4>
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
                        <div className="w-fit web-h-2 text-0a">
                            <h4>Total Net Revenue</h4>
                        </div>
                        <div className="w-fit flex gap-9 items-center">
                            <div className="w-fit flex items-center gap-3 ">
                                <h4 className='web-h-2'>AED</h4>
                                <h4 className='web-h-2'>100,999,249,000</h4>
                            </div>
                            <div className="w-fit flex items-center gap-2 ">
                                {/* <img src="/icons/triangle.svg" alt="icon" className='rotate-180 w-[14px] h-3'/> */}
                                <img src="/icons/triangleGreen.svg" alt="icon " className='w-[14px] h-3' />
                                <h4 className='web-b-2'>22.6% YoY</h4>
                            </div>
                        </div>
                    </div>

                </div>

            </div>

            <div className="w-full bg-white flex-c gap-6 pt-6 pb-7 px-12 border-1p rounded-[4px] ">
                {/* // heading */}
                <div className="flex flex-col gap-2">
                    <div className="flex justify-between pt-4 items-end">
                        <h2 className="md:text-lg h-2b text-[#01407E] ">
                        NET Revenue By Property
                        </h2>
                        <span className="md:text-[17px] text-[15px] leading-[21px] tracking-[-0.05em] text-0a flex gap-3 items-center align-bottom">
                            {/* This Week */}
                            <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px]">
                                <option className='text-[12px] border-none outline-none'>This Week</option>
                                <option className='text-[12px] border-none outline-none'>Next Week</option>

                            </select>
                            <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' />
                        </span>
                    </div>
                    <div className="border-05p"></div>
                </div>

                <div className="w-full flex-c gap-6 pt-0">

                    {Array(6).fill(0).map((_, i) => (
                        <React.Fragment key={i}>
                            <div className="w-full h-fit  flex-c gap-6 justify-between">
                                <div className="w-full flex  justify-between items-center">
                                    <div className="w-fit flex gap-4 items-center">
                                        <img src="/temp-images/property1.jpeg" alt="logo" className='h-14 w-[92px] rounded-[3px] ' />
                                        <div className="w-fit ">
                                            <h4 className='web-h-2 text-00'>Property Name</h4>
                                            <h5 className='web-b-3 text-[#717375] '>Community, Emirate, UAE</h5>
                                        </div>
                                    </div>
                                    <div className="w-auto flex gap-6 items-center">
                                        <div className="flex flex-col items-start ">
                                            <h5 className='link-2 text-[#717375]'>Net Revenue</h5>
                                            <div className="w-full flex gap-3 web-h-3 items-end">
                                            <h4>AED</h4>
                                            <h4>00,000,000,000</h4>
                                        </div>
                                        </div>
                                        
                                        {isShow != i+2  ? <button onClick={() => setIsShow(i+2) }>
                                                <img src="/icons/pluseBlueCircle .svg" alt="pluse" className='h-5 w-5 ' />
                                            </button>  : <button onClick={() => setIsShow(1) }>
                                                <img src="/icons/minusBlueCircle.svg" alt="pluse" className='h-5 w-5 ' />
                                            </button>}
                                    </div>
                                </div>

                                {isShow == (i+2) && <>
                                    <div className="bg-[#F4F3EF] border border-[#E6E6E6] px-8 pt-6 pb-5 flex-c gap-3 w-full ">
                                        <div className="w-full h-[27px] web-b-2 text-0a flex justify-between gap-3 ">
                                            <h4 className='w-28'>Discounts</h4>
                                            <h4>AED</h4>
                                            <div className="w-fit flex gap-3">
                                                <h4>AED</h4>
                                                <h4>100,999,249,000</h4>
                                            </div>
                                        </div>

                                        <div className="w-full border-05p"></div>

                                        <div className="w-full h-[27px] web-b-2 text-0a flex justify-between gap-3 ">
                                            <h4 className='w-28'>Cancellations</h4>
                                            <h4>AED</h4>
                                            <div className="w-fit flex gap-3">
                                                <h4>AED</h4>
                                                <h4>100,999,249,000</h4>
                                            </div>
                                        </div>

                                        <div className="w-full border-05p"></div>

                                        <div className="w-full h-[27px] web-b-2 text-0a flex justify-between gap-3 ">
                                            <h4 className='w-28 '>Allowances</h4>
                                            <h4>AED</h4>
                                            <div className="w-fit flex gap-3">
                                                <h4>AED</h4>
                                                <h4>100,999,249,000</h4>
                                            </div>
                                        </div>

                                </div>
                                </>}


                            </div>

                            <div className="w-full border-05p"></div>
                        </React.Fragment>
                    ))}

                </div>

            </div>

        </div>
    )
}

export default Page
