"use client";

// import { Key } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

interface CustomChartProps {
    [key:string] : string | number
}

const CustomChart= ({data}:{data:CustomChartProps[]}) => {
  return (
    // <div className="w-[440px] h-[348px] min-w-[352px] rounded-lg border p-6 flex flex-col gap-6">
    //   <div className="h-[300px] max-w-[392px] w-full flex flex-col gap-5 text-[#0A0A0A] flex-shrink">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="year" axisLine={false}  />
            <YAxis axisLine={false}  />
            <CartesianGrid strokeDasharray='5 5' vertical={false}/>
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#8B0000" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
    //   </div>
    // </div>
  );
};

export default CustomChart;
