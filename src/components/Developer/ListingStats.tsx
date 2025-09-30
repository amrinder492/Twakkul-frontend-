"use client"

import React from 'react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis } from 'recharts'

const ListingStats = () => {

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
        // { label: 'IMPRESSIONS', value: '120,345', change: '24.6%', color: 'text-purple-600' },
        // { label: 'CLICKS', value: '1,123,345', change: '3.6%', color: 'text-red-600' },
        // { label: 'LEADS', value: '9,758,123', change: '3.6%', color: 'text-yellow-600' },
    ];



    return (
        <>
            {/* second part  */}
            <div className="bg-[#F4F3EF] rounded-lg max-xl:max-w-[440px] xl:max-w-full w-full border-1p !border-[#E6E6E6] p-9 pt-6 flex-c justify-between gap-5">

                {/* // heading */}
                <div className="flex-c gap-2">
                    <div className="flex justify-between pt-4">
                        <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">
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

                <div className="max-xl:w-[368px] xl:max-w-full w-full h-[160 px] max-h-[586px] flex-c gap-5 justify-between ">
                    {stats.map((stat, index) => (<>
                        {index != 0 && <div className="border-05p"></div>}
                        <div key={index} className="h-full flex gap-3 items-center justify-between ">
                            <div className='flex-c justify-between h-[60px] w-full xl:w-[180px] max-w-[250px]'>
                                <p className="text-[11px] text-[#01407E] leading-[21px] tracking-[3%] -mt-2 font-PenumbraSansStd">
                                    {stat.label}</p>
                                <div className="flex justify-between items-baseline xl:max-w-[172px] max-w-[250px] w-full">
                                    <p className="text-[24px] leading-[28px] tracking-[1%]  text-00">{stat.value}</p>
                                    <p >{stat.change} <span className={`${stat.color}`}>▲</span></p>
                                </div>
                            </div>
                            <div className="max-xl:w-[172px]  w-full max-w-[80%] h-[60px]">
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
        </>
    )
}

export default ListingStats
