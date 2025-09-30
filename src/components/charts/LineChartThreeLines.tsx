'use client'

import React from 'react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
const LineChartThreeLines = ({data}:{data:{[key:string ]: string | number}[]}) => {
    const LineData = data
    return (
        <div className="max-xl:max-w-[368px] w-full h-[212px] ">
            <ResponsiveContainer>
                <LineChart data={LineData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey='Year' axisLine={false} />
                    <YAxis axisLine={false} />
                    <Tooltip/>
                    <Line dataKey='shares' stroke='#E90707' strokeWidth={2} dot={false} />
                    <Line dataKey='referrals' stroke='#AD0505' strokeWidth={2} dot={false} />
                    <Line dataKey='conversations' stroke='#6A0303' strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}

export default LineChartThreeLines
