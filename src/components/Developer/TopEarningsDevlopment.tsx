import React from 'react'

const TopEarningsDevlopment = () => {
    return (
        <div className="bg-[#F4F3EF] rounded-lg h-full max-h-[553px]  w-full border-1p !border-[#E6E6E6] p-9 pt-6 flex-c justify-between gap-6">
            {/* // heading */}
            <div className="flex flex-col gap-2">
                <div className="flex justify-between w-full pt-4">
                    <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">
                        Top Earning DEVELOPMENTS
                    </h2>
                    <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
                        {/* This Week */}
                        <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px]">
                            <option className='text-[12px] border-none outline-none'>Last 3 months</option>
                            <option className='text-[12px] border-none outline-none'>Next 3 months</option>

                        </select>
                        <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' />
                    </span>
                </div>
                <div className="border-05p"></div>
            </div>

            <div className="w-full h-full flex-c gap-4">

                {Array(5).fill(0).map((_, i)=>{
                    return <React.Fragment key={i}>
                        <div className="w-full h-14 flex justify-between">
                    <div className="flex gap-4 h-full ">
                        <img src="/temp-images/property1.jpeg" alt="image" className='h-full w-full max-w-[92px] rounded-[3px]' />

                        <div className="w-[198px]">
                            <h4 className='web-h-2 text-00'>Property Name</h4>
                            <h6 className='web-b-3 text-[#717375]'>Emirate, UAE</h6>
                        </div>
                    </div>
                    <div className="flex gap-3 items-end justify-end">
                        <h4 className='text-00 web-h-0'>AED</h4>
                        <h4 className='text-00 web-h-0'>00,000,000,000</h4>
                    </div>
                </div>

                {4> i && <div className="w-full border-05p "></div>}
                    </React.Fragment>
                })}

            </div>

        </div>
    )
}

export default TopEarningsDevlopment
