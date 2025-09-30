'use client'

import React, { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from 'recharts';



const ActivityChart = () => {


    const [barSize, setBarSize] = useState(20); // Default bar size
    
        useEffect(() => {
            const updateBarSize = () => {
              const screenWidth = window.innerWidth;
        
              if (screenWidth < 640) setBarSize(12); // Small screens (mobile)
              else if (screenWidth < 1024) setBarSize(16); // Tablets
              else setBarSize(20); // Default for larger screens
            }
            updateBarSize(); // Initial call
            window.addEventListener("resize", updateBarSize); // Update on resize
        
            return () => window.removeEventListener("resize", updateBarSize);
          }, []);


    const barData = [
        { month: 'Jan', units: 1200, units2: 1400 },
        { month: 'Feb', units: 1500, units2: 1350 },
        { month: 'Mar', units: 1300, units2: 1250 },
        { month: 'Apr', units: 1600, units2: 1700 },
        { month: 'May', units: 1700, units2: 1650 },
        { month: 'Jun', units: 1800, units2: 1750 },
        { month: 'Jul', units: 1900, units2: 1850 },
        { month: 'Aug', units: 2000, units2: 1950 },
        { month: 'Sep', units: 1700, units2: 1800 },
        { month: 'Oct', units: 1600, units2: 1750 },
        { month: 'Nov', units: 1500, units2: 1600 },
        { month: 'Dec', units: 1400, units2: 1450 }
    ];


    return (
        <div>
            {/* Inventory Chart */}
            <div className="flex-c gap-4 max-xl:max-w-[916px] xl:w-full max-h-[441px] h-full w-full bg-[#F4F3EF] p-3 pb-9 pt-6 rounded-lg  border-1p !border-[#E6E6E6]">
                <div className="flex-c gap-2 h-[45px]">
                    <div className="flex justify-between gap-3 ">
                        <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">
                            Activity
                            </h2>
                        <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
                            <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px] ">
                                <option className='text-[12px] border-none outline-none'>This Year</option>
                                <option className='text-[12px] border-none outline-none'>Next Year</option>

                            </select>
                            <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' />
                        </span>
                    </div>
                    <div className="border-05p"></div>
                </div>

                {/* Bar Chart */}
                <div className="sm:w-full max-xl:w-[105%] xl:max-w-full sm:max-w-[840px] h-[255px]  mx-auto">
                    <ResponsiveContainer width="100%" height="100%" >
                        <BarChart data={barData}>
                            <CartesianGrid strokeDasharray={'0 0'} vertical={false} className='z-20' />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} orientation='right' />
                            {/* <Tooltip /> */}
                            <Bar dataKey="units" fill="#BABEC1" stackId={1} barSize={barSize} radius={[0, 0, 10, 10]} />
                            <Bar dataKey="units2" fill="#01407E" stackId={1} barSize={barSize} radius={[10, 10, 0, 0]} />

                        </BarChart>
                    </ResponsiveContainer>
                </div>


                <div className="w-fit h-[49px] flex max-md:flex-wrap  mx-auto">
                    <div className="w-full flex justify-between gap-4 md:gap-10 lg:gap-[72px] text-center">
                        <div>
                            <p className="text-00 web-h-0">549</p>
                            <p className="link-2 text-[#717375]">LEADS</p>
                        </div>
                        <div>
                            <p className="text-00 web-h-0">422</p>
                            <p className="link-2 text-[#717375]">SALES</p>
                        </div>
                        <div>
                            <p className="text-00 web-h-0">127</p>
                            <p className="link-2 text-[#717375]">DEAD LEADS</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ActivityChart
