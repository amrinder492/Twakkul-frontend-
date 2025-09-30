'use client'
import React from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  // Area,
  Line,
} from 'recharts';

// Define the shape of our data items
interface ROIData {
  year: string;
  investment: number;
  yield: number;
  growth: number;
}

// Example data (15 years). Adjust values as needed.
const data: ROIData[] = [
  { year: 'Year 1',  investment: 100, yield:  10, growth: 110 },
  { year: 'Year 2',  investment: 110, yield:  15, growth: 125 },
  { year: 'Year 3',  investment: 120, yield:  20, growth: 140 },
  { year: 'Year 4',  investment: 130, yield:  30, growth: 160 },
  { year: 'Year 5',  investment: 150, yield:  35, growth: 185 },
  { year: 'Year 6',  investment: 170, yield:  45, growth: 215 },
  { year: 'Year 7',  investment: 190, yield:  55, growth: 245 },
  { year: 'Year 8',  investment: 210, yield:  70, growth: 280 },
  { year: 'Year 9',  investment: 230, yield:  90, growth: 320 },
  { year: 'Year 10', investment: 250, yield: 120, growth: 370 },
  { year: 'Year 11', investment: 280, yield: 140, growth: 420 },
  { year: 'Year 12', investment: 310, yield: 170, growth: 480 },
  { year: 'Year 13', investment: 340, yield: 200, growth: 540 },
  { year: 'Year 14', investment: 380, yield: 230, growth: 610 },
  { year: 'Year 15', investment: 420, yield: 280, growth: 700 },
];

const InvestmentChart: React.FC = () => {    // (investment * (1 + yield /100)) 
  return (
    <div className="px-4">
      {/* <h2 className="text-2xl font-bold mb-4">Return on Investment</h2> */}
      
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart
          data={data}
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        >
          <CartesianGrid strokeDasharray="0 0"  vertical={false}/>
          <XAxis dataKey="year" 
          tick={{ 
            fontSize: 13,
            letterSpacing: '0.02em',
            fontWeight: 300,
            fontFamily: "noto-sans",
            fill: '#000'
          }}
          tickMargin={16}
          />
          <YAxis axisLine={false} />
          
          <Tooltip
            formatter={(value) =>
              new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
              }).format(value as number)
            }
          />
          <Legend 
           verticalAlign="bottom"
           wrapperStyle={{
             paddingTop: 52, // this usually works better than marginTop
           }}
           />
          
          {/* Bars for Investment and Yield */}
          <Bar dataKey="investment" fill="#AD0505" name="Investment" barSize={50} />
          <Bar dataKey="yield" fill="#6A0303" name="Yield" barSize={50} />

          <Line dataKey='growth' name='Growth' fill="#FBBF24" type="monotone" dot={false}/>
          
          {/* Area for Growth */}
          {/* <Area
            type="monotone"
            dataKey="growth"
            fill="#FBBF24"
            stroke="#F59E0B"
            name="Growth"
            stackId='1'
          />
          <Area
            type="monotone"
            dataKey="growth"
            fill="#FBBF24"
            stroke="#F59E0B"
            name="Growth"
            stackId='1'
          /> */}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default InvestmentChart;
