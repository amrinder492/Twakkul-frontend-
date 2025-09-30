import IncomeTrendsChart from '@/components/Developer/charts/IncomeTrendsChart';
import PerformanceLineChart from '@/components/Developer/charts/PerformanceLineChart';
import SalesToTargetChart from '@/components/Developer/charts/SalesToTargetChart';
import TopEarningsDevlopment from '@/components/Developer/TopEarningsDevlopment';
import React from 'react'

const page = () => {

    const data = [
        { label: "Revenue", count: 4, percentage: '12,345,678,901', color: "bg-[#B3E5FC]" },
        { label: "Expenses", count: 12, percentage: '12,345,678,901', color: "bg-[#0259B0]" },
        { label: "EBIT", count: 7, percentage: '12,345,678,901', color: "bg-[#01264C]" },
    ];


    return (
        <div className='w-full p-2 md:p-5 flex-c gap-3'>

            {/* // Developement Dashboard   */}
            <div className="w-full mx-auto">
                <div className="flex gap-3">
                    {/* first part of first container  */}
                    <div className=" bg-[#F4F3EF] w-full h-full basis-2/3 max-h-[328px] p-6 md:p-9 rounded-lg border-1p !border-[#E6E6E6] flex-c gap-5 md:gap-8">
                        <div className="h-[92px] flex-c justify-between ">
                            <div className="flex justify-between items-center w-full h-7 text-0a web-h-0">
                                <h2 className="">
                                    Gross Revenue
                                </h2>
                                <span className="flex gap-3 items-center">
                                    <h4>AED</h4>
                                    <h4>116,453,999,012</h4>
                                </span>
                            </div>
                            <div className="flex gap-1 w-full">
                                {data.map((item, index) => (
                                    <div
                                        key={index}
                                        className={`md:h-12 sm:h-8 h-6 ${item.color} rounded-[4px] w-full`}
                                        style={{ width: `${item.percentage}%` }}
                                    ></div>
                                ))}
                            </div>
                        </div>

                        <div className="flex-c gap-3">
                            {data.map((item, index) => (
                                <div key={index} className="flex justify-between rounded-[4px] items-center text-[17px] md:leading-[27px] tracking-[-0.25%] text-0a mb-2 ">
                                    <div className="flex items-center gap-2 w-[175px]">
                                        <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
                                        {item.label}
                                    </div>
                                    <div className="md:max-w-[50%] max-w-[25%] w-full flex justify-between items-center">
                                        <div className="text-left flex gap-3 min-w-16 justify-end web-b-2" >
                                            {item.count} %
                                            {/* <img src="/icons/triangle.svg" alt="icon" /> */}
                                            <img src="/icons/triangleGreen.svg" alt="icon" />
                                        </div>
                                        <div className="text-right flex gap-3 web-h-3 text-0a">
                                            <h5>AED</h5>
                                            {item.percentage}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Second part of first container  */}
                    <div className="flex flex-wrap basis-1/3 gap-3 w-full xl:grid xl:grid-cols-2">
                        {Array(4)
                            .fill(0)
                            .map((_, index) => (
                                <div key={index} className="bg-[#F4F3EF] w-full max-xl:max-w-[214px] h-[158px] rounded-lg border-1p !border-[#E6E6E6] text-center flex-c gap-3 justify-center items-center ">
                                    <div className="md:text-[24px] web-h-0 text-00 flex-c gap-2">
                                        <h4>00%</h4>
                                    <span className='flex gap-[6px] items-center web-b-2'>
                                            <h4>22.6%</h4>
                                            <img src="/icons/triangleGreen.svg" alt="icon" />
                                        </span>
                                    </div>
                                    <div className="md:text-[17px] font-PenumbraSansStd link-2 text-[#01407E]">                                       
                                        {index === 0 && "AVG GPM"}
                                        {index === 1 && "AVG EBIT"}
                                        {index === 2 && "AVG ROI"}
                                        {index === 3 && "AVG IRR"}
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </div>

            {/* // Income Dashboard   */}
            <div className="w-full">
                <IncomeTrendsChart/>
            </div>

            {/* // Slaes to target Chart   */}
            <div className="flex gap-3 mx-auto w-full">
                <div className=' w-full flex-[0.5]'>
                <SalesToTargetChart />
                </div>
            
                <div className="flex-c gap-3 h-[851px] flex-[0.5]">
                    <PerformanceLineChart />
                    <TopEarningsDevlopment/>
                </div>
            </div>


        </div>
    )
}

export default page
