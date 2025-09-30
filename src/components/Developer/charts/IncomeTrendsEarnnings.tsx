"use client";

import React  from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Legend,
    CartesianGrid,
} from "recharts";

const chartData = [
    { month: "Jan", thisYear: 30, lastYear: 25 },
    { month: "Feb", thisYear: 32, lastYear: 22 },
    { month: "Mar", thisYear: 28, lastYear: 10 },
    { month: "Apr", thisYear: 35, lastYear: 18 },
    { month: "May", thisYear: 38, lastYear: 25 },
    { month: "Jun", thisYear: 42, lastYear: 28 },
    { month: "Jul", thisYear: 45, lastYear: 30 },
    { month: "Aug", thisYear: 40, lastYear: 27 },
    { month: "Sep", thisYear: 37, lastYear: 25 },
    { month: "Oct", thisYear: 34, lastYear: 22 },
    { month: "Nov", thisYear: 33, lastYear: 20 },
    { month: "Dec", thisYear: 35, lastYear: 22 },
];

const IncomeTrendsEarnnings = () => {
    // const [year, setYear] = useState("This Year");

    return (
        <div className="w-full bg-white flex-c gap-12 pb-6">
            {/* Header Section */}
            <div className="flex flex-col gap-2">
                <div className="flex justify-between pt-4">
                    <h2 className="md:text-lg h-2b text-[#01407E] uppercase ">
                    Income Trends
                    </h2>
                    <span className="md:text-[17px] text-[15px] leading-[21px] tracking-[-0.05em] text-0a flex gap-3 items-center align-bottom">
                        {/* This Week */}
                        <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px]">
                            <option className='text-[12px] border-none outline-none'>This Year</option>
                            <option className='text-[12px] border-none outline-none'>Next Year</option>

                        </select>
                        <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' />
                    </span>
                </div>
                <div className="border-05p"></div>
            </div>

            {/* Chart Section */}
            <div className="w-full h-[293px] -ml-6 ">
            <ResponsiveContainer width="105%" height={350}>
                <LineChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
                    <XAxis dataKey="month"  axisLine={false} tickLine={false} tick={{ fontFamily: 'PenumbraSansStd' }}/>
                    <YAxis  axisLine={false} tickLine={false} tickMargin={24} tick={{ fontFamily: 'SeoulNamsan' }}/>
                    <Tooltip />
                    <CartesianGrid horizontal={false} stroke="#D8DCE0" />
                    <Legend
                         verticalAlign="bottom"
                         align="center"
                         wrapperStyle={{ marginBlockEnd: -20}} // Alternative way to push it down
                          // Ensures space is allocated for the legend
                    />
                    <Line
                        type="monotone"
                        dataKey="thisYear"
                        stroke="#01407E"
                        strokeWidth={2}
                        name="This Year"
                        dot={false}
                    />
                    <Line
                        type="monotone"
                        dataKey="lastYear"
                        stroke="#01407E"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        name="Last Year"
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
            </div>
        </div>
    );
};

export default IncomeTrendsEarnnings;
