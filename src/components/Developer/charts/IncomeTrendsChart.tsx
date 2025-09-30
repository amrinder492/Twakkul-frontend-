'use client';

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from 'recharts';
// import { useState } from 'react';

const data = [
    { month: 'Jan', netRevenue: 32, netIncome: 22 },
    { month: 'Feb', netRevenue: 28, netIncome: 19 },
    { month: 'Mar', netRevenue: 35, netIncome: 25 },
    { month: 'Apr', netRevenue: 30, netIncome: 20 },
    { month: 'May', netRevenue: 38, netIncome: 27 },
    { month: 'Jun', netRevenue: 30.45, netIncome: 21.36 },
    { month: 'Jul', netRevenue: 40, netIncome: 30 },
    { month: 'Aug', netRevenue: 36, netIncome: 28 },
    { month: 'Sep', netRevenue: 33, netIncome: 23 },
    { month: 'Oct', netRevenue: 37, netIncome: 26 },
    { month: 'Nov', netRevenue: 35, netIncome: 25 },
    { month: 'Dec', netRevenue: 42, netIncome: 31 },
];

const IncomeTrendsChart = () => {
    return (
        <div className="bg-[#F4F3EF] rounded-lg h-full max-h-[492px] mx-auto w-full border-1p !border-[#E6E6E6] p-9 pt-6 flex-c justify-between gap-9">
            {/* // heading */}
            <div className="flex flex-col gap-2">
                <div className="flex justify-between w-full pt-4">
                    <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">
                        Income Trends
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
            <div className="w-full h-[325px] -ml-5">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <CartesianGrid vertical={false}/>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} 
                    tick={{
                        fontFamily: 'PenumbraSansStd',
                        fontSize: 11,
                        letterSpacing: '0.03em',
                        fontWeight: 400,
                        dy: 8, // optional: move text downward slightly
                      }}
                    />
                    <YAxis axisLine={false} tickLine={false}
                    tick={{
                        fontFamily: 'PenumbraSansStd',
                        fontSize: 11,
                        letterSpacing: '0.03em',
                        fontWeight: 400,
                        dy: 8, // optional: move text downward slightly
                      }}
                    />
                    <Legend wrapperStyle={{bottom:-20, left: 10 }}/>
                    <Tooltip formatter={(value: number) => `AED ${value}M`} />
                    <Area type="monotone" dataKey="netRevenue" stroke="#0f172a" fill="#0f172a" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="netIncome" stroke="#60a5fa" fill="#60a5fa" fillOpacity={0.4} />
                </AreaChart>
            </ResponsiveContainer>
            </div>
        </div>
    );
};

export default IncomeTrendsChart;
