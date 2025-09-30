import InventoryDashboard from '@/components/Developer/InventoryDashboard';
import UnitsBuiltsDashboard from '@/components/Developer/UnitsBuiltsDashboard';
import React from 'react'

const page = () => {

    const data = [
        { label: "Design / EOI", count: 4, percentage: 8, color: "bg-[#B3E5FC]" },
        { label: "Under Construction", count: 12, percentage: 52, color: "bg-[#0259B0]" },
        { label: "Completed", count: 7, percentage: 40, color: "bg-[#01264C]" },
    ];


    return (
        <div className='w-full p-2 md:p-5 flex-c gap-3'>

            {/* // Developement Dashboard   */}
            <div className="w-full max-xl:max-w-[1368px] mx-auto">
                <div className="flex max-lg:flex-wrap gap-3 ">

                    {/* first part of first container  */}
                    <div className=" bg-[#F4F3EF] max-xl:max-w-[916px] xl:w-2/3 w-full h-full max-h-[328px] p-6 md:p-9 rounded-lg border-1p !border-[#E6E6E6] flex-c gap-5 md:gap-8">
                        <div className="h-[92px] flex-c justify-between  gap-6 mb-4">
                            <div className="flex justify-between items-center w-full h-7 text-0a">
                                <h2 className="web-h-0 font-SeoulNamsan">Total Developments</h2>
                                <span className="web-h-0">12</span>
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

                        <div className="flex-c gap-3 ">
                            {data.map((item, index) => (
                                <div key={index} className="flex justify-between rounded-[4px]  items-center text-[17px] md:leading-[27px] tracking-[-0.25%] text-0a mb-2 ">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
                                        {item.label}
                                    </div>
                                    <div className="md:max-w-[40%] max-w-[25%] w-full flex justify-between leading-[28px] tracking-[1%]">
                                        <div className="text-right min-w-7">{item.count}</div>
                                        <div className="text-right">{item.percentage}%</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    {/* Second part of first container  */}
                    <div className="max-xl:flex max-xl:flex-wrap  w-full xl:w-1/3 max-lg:max-w-[440px] xl:grid xl:grid-cols-2 gap-3">
                        {Array(4)
                            .fill(0)
                            .map((_, index) => (
                                <div key={index} className="bg-[#F4F3EF] min-xl:min-w-[208px] w-full max-xl:max-w-[214px] h-[158px] rounded-lg border-1p !border-[#E6E6E6] text-center flex-c gap-4 justify-center items-center ">
                                    <div className="web-h-0 text-00">4,567,789</div>
                                    <div className=" link-2 text-[#717375] whitespace-pre-line text-center">
                                        {index === 0 && <>SQF <br/> DESIGN</>}
                                        {index === 1 && <>SQF <br/> DEVELOPED</>}
                                        {index === 2 && <>SQF <br/> CONSTRUCTION</>}
                                        {index === 3 && <>SQF <br/> COMPLETED</>}
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </div>

            {/* // Inventory Dashboard   */}
            <div className="">
            <InventoryDashboard />
            </div>

             {/* // Units and Builts Dashboard   */}
            <div className="">
            <UnitsBuiltsDashboard/>
            </div>
             

        </div>
    )
}

export default page
