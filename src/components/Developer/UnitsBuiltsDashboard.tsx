"use client"

import React, { useState, useEffect } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, XAxis, YAxis } from 'recharts'

const UnitsBuiltsDashboard = () => {

    const [barSize, setBarSize] = useState(16); // Default bar size

    useEffect(() => {
        const updateBarSize = () => {
            const screenWidth = window.innerWidth;

            if (screenWidth < 640) setBarSize(8); // Small screens (mobile)
            else if (screenWidth < 1024) setBarSize(12); // Tablets
            else setBarSize(16); // Default for larger screens
        }
        updateBarSize(); // Initial call
        window.addEventListener("resize", updateBarSize); // Update on resize

        return () => window.removeEventListener("resize", updateBarSize);
    }, []);



    const barData = [
        { day: 'MON', units: 300, units2: 380 },
        { day: 'TUE', units: 380, units2: 360 },
        { day: 'WED', units: 320, units2: 300 },
        { day: 'THU', units: 350, units2: 430 },
        { day: 'FRI', units: 370, units2: 350 },
        { day: 'SAT', units: 310, units2: 390 },
        { day: 'SUN', units: 500, units2: 480 }
    ];

    const data = [
        { name: 'JAN', value: 30 },
        { name: 'FEB', value: 25 },
        { name: 'MAR', value: 40 },
        { name: 'APR', value: 50 },
        { name: 'MAY', value: 70 },
        { name: 'JUN', value: 60 },
        { name: 'JUL', value: 30 },
        { name: 'AUG', value: 25 },
    ];

    const stats = [
        { label: 'PUBLISHED', value: '35', change: '22.6%', color: 'text-blue-600' },
        { label: 'ACTIVE', value: '27', change: '13.4%', color: 'text-green-600' },
        { label: 'IMPRESSIONS', value: '120,345', change: '24.6%', color: 'text-purple-600' },
        { label: 'CLICKS', value: '1,123,345', change: '3.6%', color: 'text-red-600' },
        { label: 'LEADS', value: '9,758,123', change: '3.6%', color: 'text-yellow-600' },
    ];

    return (
        <div>
            <div className="w-full max-w- [1368px] h-fit flex gap-3 max-xl:flex-wrap mx-auto">

                {/* first part  */}
                <div className="xl:w-2/3 w-full h-full bg-[#F4F3EF] flex-c gap-5 rounded-lg border-1p !border-[#E6E6E6] px-3 md:px-9 pb-9 pt-6">
                    {/* // heading  */}
                    <div className="flex-c gap-2">
                        <div className="flex justify-between pt-4">
                            <h2 className="md:text-lg text-[16px] leading-[21px] tracking-[5%] text-[#01407E] font-PenumbraSansStd">
                                UNITS BUILT / SOLD
                            </h2>
                            <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
                                <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px]">
                                    <option className='text-[12px] border-none outline-none'>This Week</option>
                                    <option className='text-[12px] border-none outline-none'>Next Week</option>

                                </select>
                                <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' />
                            </span>
                        </div>
                        <div className="border-05p"></div>
                    </div>

                    <div className="flex max-xl:flex-wrap xl:gap-6 gap-4">
                        {/* Second part of first container  */}
                        <div className="flex flex-wrap gap-3 w-full xl:max-w-[208px]">
                            {Array(3)
                                .fill(0)
                                .map((_, index) => (
                                    <div key={index} className="bg-[#F4F3EF] min-w-[208px] w-full max-w-[214px] h-[145px] rounded-lg border-1p text-center flex-c gap-4 justify-center items-center ">
                                        <div className="max-md:text-[22px] web-h-0 text-00">4,567,789</div>
                                        <div className="max-md:text-[15px] link-2 text-[#717375] font-PenumbraSansStd">
                                            {index === 0 && "BUILT"}
                                            {index === 1 && "SOLD"}
                                            {index === 2 && "RATIO"}
                                        </div>
                                    </div>
                                ))}
                        </div>

                        {/* Bar Chart  */}
                        <div className="w-full h-[460px] mx-auto overflow-visible">
                            <div className="h-full w-full ">
                                <ResponsiveContainer width="106%" height="100%" >
                                    <BarChart data={barData}>
                                        <Legend />
                                        <CartesianGrid strokeDasharray={'0 0'} vertical={false} className='z-20' />
                                        <XAxis dataKey="day" axisLine={false} tickLine={false} 
                                        tick={{
                                            fontSize: 11,
                                            fontWeight: 400,
                                            fill: '#717375', 
                                            fontFamily: 'PenumbraSansStd , sans-serif',
                                        }}
                                        />
                                        <YAxis axisLine={false} tickLine={false} orientation='right' 
                                        tick={{
                                            fontSize: 11,
                                            fontWeight: 400,
                                            fill: '#717375', 
                                            fontFamily: 'PenumbraSansStd , sans-serif',
                                        }} />
                                        {/* <Tooltip /> */}
                                        <Bar dataKey="units" fill="#01407E" barSize={barSize} radius={[6, 6, 0, 0]} />
                                        <Bar dataKey="units2" fill="#B3D8FE" barSize={barSize} radius={[6, 6, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>

                {/* second part  */}
                <div className="bg-[#F4F3EF] rounded-lg xl:w-1/3 w-full h-full border-1p !border-[#E6E6E6] p-8 pt-6 flex-c justify-between gap-5">

                    {/* // heading */}
                    <div className="flex-c gap-2">
                        <div className="flex justify-between pt-4">
                            <h2 className="md:text-lg text-[16px] leading-[21px] tracking-[5%] text-[#01407E] font-PenumbraSansStd">
                                Listings
                            </h2>
                            <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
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

                    <div className="xl:w- [368px] w-full h-full max-h-[586px] flex-c gap-5 justify-between ">
                        {stats.map((stat, index) => (<>
                            {index != 0 && <div className="border-05p"></div>}
                            <div key={index} className="h-full flex gap-3 items-center justify-between ">
                                <div className='flex-c justify-between h-[60px] w-full min-w-[180px] xl:w-[180px] max-w-[250px]'>
                                    <p className="text-[11px] text-[#01407E] leading-[21px] tracking-[3%] -mt-2 font-PenumbraSansStd">
                                        {stat.label}</p>
                                    <div className="flex justify-between items-baseline xl:max-w-[172px] max-w-[250px] w-full">
                                        <p className="web-h-0  text-00">{stat.value}</p>
                                        <p >{stat.change} <span className={`${stat.color}`}>▲</span></p>
                                    </div>
                                </div>
                                <div className="xl:w- [172px] w-full max-w-[80%] h-[60px]">
                                    <div className="-mt-2">
                                        <ResponsiveContainer width="100%" height={80}>
                                            <LineChart data={data}>
                                                <CartesianGrid stroke="#ddd" strokeDasharray="3 3" vertical={false} />
                                                <XAxis dataKey="name" tick={{ fontSize: 8, fill: "#666" }} tickLine={false} axisLine={false} />
                                                <Line type="monotone" dataKey="value" stroke="#1E3A8A" strokeWidth={1} dot={{ r: 1, fill: "#1E3A8A" }} />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        </>

                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UnitsBuiltsDashboard
