// 'use client';

import React from 'react';

interface TierProgressProps {
  tier: number; // Value from 1 to 6
}

const ProgressBar: React.FC<TierProgressProps> = ({ tier }) => {
  const tierCount = 6; // Total number of tiers
  const progressPercentage = ((tier - 1) / (tierCount - 1)) * 100; // Convert tier to percentage

  return (
    <div className="w-full md:max-w-3/4 h-[316px] flex-c justify-between bg-white border-1p rounded-lg p-9 pt-6 font-PenumbraSansStd">
      {/* Title */}
      <div className="w-full h-11 pt-4 flex-c gap-2">
        <h3 className="text-[#AD0505] h-[21px] text-[18px] leading-[21px] tracking-[5%] uppercase ">
            Status</h3>
        <div className="border-05p "></div>
      </div>

      {/* Tier Labels */}
      <div className="flex justify-between text-[#0A0A0A] text-[15px] leading-[21px] tracking-[10%]">
        {Array.from({ length: tierCount }, (_, index) => (
          <span key={index} className=" w-fit text-center">
            TIER <br />{index}
          </span>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="relative mt-2 w-full h-4 bg-[#EFEFEF] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#AD0505] rounded-full transition-all duration-500"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      {/* Bottom Labels */}
      <div className="flex justify-between text-[15px] text-[#AD0505] leading-[21px] tracking-[10%]">
        <span>Fresh Face</span>
        <span>Embassador</span>
      </div>
    </div>
  );
};

export default ProgressBar;
