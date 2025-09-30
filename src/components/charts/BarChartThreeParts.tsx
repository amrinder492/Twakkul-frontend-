'use client'

import React from 'react'
import { Bar,  CartesianGrid, ComposedChart, Line, ResponsiveContainer, XAxis, YAxis } from 'recharts'

const BarChartThreeParts = ({data}:{data:{[key: string]: string | number}[]}) => {
    const barData = data
  return (
    <div className="max-xl:max-w-[368px] w-full h-[222px] overflow-visible">
        <ResponsiveContainer width='100%' height='100%' style={{ overflow: 'visible' ,top:-100,}} >
            <ComposedChart data={barData} >
                {/* <Legend/> */}
                {/* <Tooltip/> */}
                <CartesianGrid strokeDasharray="3 3" vertical={false}  />
                <XAxis dataKey='name'/>
                <YAxis />
                <Bar dataKey='commission' stackId={1} fill='#6A0303' barSize={10}  />
                <Bar dataKey='credits' stackId={1} fill='#AD0505' barSize={10} radius={[5,5,0,0]} />
                <Line type='monotone' dataKey='purchase' strokeWidth={2} stroke='#D40000' dot={false} />
               
            </ComposedChart>
        </ResponsiveContainer>
    </div>
  )
};

export default BarChartThreeParts
