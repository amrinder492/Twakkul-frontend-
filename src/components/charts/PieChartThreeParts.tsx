'use client'

import React from 'react'
import { Cell, Legend, LegendProps, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

// type LegendPayloadItem = {
//   color: string;
//   value: string | number;
//   type?: string;
//   id?: string;
// };



const CustomLegend = ({ payload }: LegendProps) => {
  if (!payload) return null;

  return (
    <ul className="flex gap-3 md:gap-5 lg:gap-8 justify-between w-fit mx-auto">
      {payload.map((entry, index) => (
        <li key={`item-${index}`} className="flex items-center gap-2">
          <div
            style={{
              width: 12,
              height: 12,
              backgroundColor: entry.color as string,
              borderRadius: '50%',
            }}
          />
          <span>{entry.value}</span>
        </li>
      ))}
    </ul>
  )
}


const PieChartThreeParts = ({data}:{data:{[key: string]: string | number}[]}) => {
    const pieData = data
  return (
    <div className="max-w-[368px] w-full h-[282px] overflow-visible">
        <ResponsiveContainer width='100%' height='100%' style={{ overflow: 'visible' }} >
            <PieChart >
                <Legend content={<CustomLegend />} />
                <Tooltip/>
                <Pie 
                data={pieData} 
                dataKey='value' 
                cx='50%' cy='50%' 
                innerRadius={55} outerRadius={90} 
                label labelLine={false}
                // nameKey="name"  
                startAngle={-35}
                >
                <Cell fill="#6A0303"/>
                <Cell fill="#AD0505"/>
                <Cell fill="#E90707"/>
                </Pie>
            </PieChart>
        </ResponsiveContainer>
    </div>
  )
};

export default PieChartThreeParts
