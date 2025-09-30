"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
// import Image from 'next/image';

const leaderboardData = [
  {
    id: 1,
    name: "User 1",
    referrals: 60000,
    image: "/temp-images/property1.jpeg",
  },
  {
    id: 2,
    name: "User 2",
    referrals: 50000,
    image: "/temp-images/property1.jpeg",
  },
  {
    id: 3,
    name: "User 3",
    referrals: 30000,
    image: "/temp-images/property1.jpeg",
  },
  {
    id: 4,
    name: "User 4",
    referrals: 15000,
    image: "/temp-images/property1.jpeg",
  },
  {
    id: 5,
    name: "User 5",
    referrals: 5000,
    image: "/temp-images/property1.jpeg",
  },
];

const maxReferrals = 70000;

// ✅ Custom Y-Axis Tick Component to display images

interface FormValues {
  x?: number;
  y?: number;
  payload: { [key: string]: string };
}

const CustomYAxisTick = (props: FormValues) => {
  const { x = 0, y = 0, payload } = props;
  const user = leaderboardData.find((u) => u.name == payload.value);

  return user ? (
    <g transform={`translate(${x},${y})`}>
      <foreignObject x={-50} y={-25} width={48} height={48}>
        <img
          src={user.image}
          alt={user.name}
          className="rounded-full h-12 w-12 "
        />
      </foreignObject>
      {/* <text x={-60} y={10} fill="#333" fontSize={12} textAnchor="end">
                {user.name}
            </text> */}
    </g>
  ) : null;
};

const ReferralChart = () => {
  return (
    <div className="bg-white px-9 pt-10 rounded-lg shadow-md w-full mx-auto">
      <div className="flex-c justify-between gap-2">
        <div className="flex h-[22px] justify-between items-center">
          <h2 className="text-[#AD0505] font-PenumbraSansStd h-2b">
            REFERRALS LEADER BOARD
          </h2>
          <span className="flex gap-3  text-[14px] md:text-[17px] leading-[27px] tracking-[-0.25%]">
            This Year
            <span className="h-fit mt-2">
              <img
                src="/icons/rightArrow.svg"
                alt="arrow"
                className="rotate-90 w-2 h-[14px] "
              />
            </span>
          </span>
        </div>
        <div className="w-full border-05p"></div>
      </div>

      <div className="w-full -mt-[5px] -ml-2">
        <ResponsiveContainer width="102%" height={398}>
          <BarChart
            data={leaderboardData}
            layout="vertical"
            // margin={{ left: 80 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              axisLine={false}
              type="number"
              domain={[0, maxReferrals]}
              tickFormatter={(value) => `${value / 1000}K`}
            />
            <YAxis
              axisLine={false}
              dataKey="name"
              type="category"
            //   width={120}
              tick={(props) => <CustomYAxisTick {...props} />}
              tickLine={false}
            />
            {/* <Tooltip /> */}
            <Bar
              dataKey="referrals"
              fill="#AD0505"
              barSize={15}
              radius={[10, 10, 10, 10]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      {/* <div className="flex justify-between text-gray-500 text-xs mt-1">
                {scaleMarkers.map((marker, index) => (
                    <span key={index}>{marker}</span>
                ))}
            </div> */}
    </div>
  );
};

export default ReferralChart;
