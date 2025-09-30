import Image from "next/image";
import React from "react";

const buyersData = [
    { country: "India", flag: "/images/flags/india.png", percentage: "50%", count: "123,456,789" },
    { country: "UAE", flag: "/images/flags/uae.png", percentage: "27%", count: "79,456,789" },
    { country: "Saudi Arabia", flag: "/images/flags/saudi.png", percentage: "13%", count: "1,456,789" },
    { country: "Russia", flag: "/images/flags/russia.png", percentage: "6%", count: "768,112" },
    { country: "Pakistan", flag: "/images/flags/pakistan.png", percentage: "5%", count: "424,346" },
    { country: "United Kingdom", flag: "/images/flags/uk.png", percentage: "4%", count: "382,339" },
    { country: "South Africa", flag: "/images/flags/south-africa.png", percentage: "2%", count: "240,456" }
];

const BuyersStats = () => {
    return (
        <div className="bg-[#F4F3EF] rounded-lg p-9 pt-6 flex-c gap-6 border-1p !border-[#E6E6E6] w-full max-xl:w-[440px] xl:max-w-full h-[784px]">
            {/* Header */}
            <div className="flex-c gap-2 pt-4">
                <div className="flex justify-between gap-2 ">
                    <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">BUYERS</h2>
                    <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
                        <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px] ">
                            <option className='text-[12px] border-none outline-none'>Last 6 Months</option>
                            <option className='text-[12px] border-none outline-none'>Next 6 Months</option>

                        </select>
                        <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' />
                    </span>
                </div>
                <div className="border-05p"></div>
            </div>

            {/* Map Image */}
            <div className="relative xl:w-full max-xl:w-[368px] w-full h-[228px] mx-auto">
                <Image src="/images/map.png" alt="World Map" fill style={{ objectFit: 'contain' }} />
            </div>

            {/* Buyers List */}
            <div className="flex-c gap-4 h-[420px]">
                {buyersData.map((buyer, index) => (
                    <React.Fragment key={index}>
                        <div className="h-[30px] w-full flex items-center justify-between gap-2 text-0a ">
                            <div className="max-w-[181px] w-full flex gap-2 items-center ">
                                <div className="">
                                <Image src={buyer.flag} alt={buyer.country} width={48} height={30} />
                                </div>
                                <span className="web-b-2 w-fit">{buyer.country}</span>
                            </div>
                            <div className="flex justify-between w-full">
                                <span className="web-h-3 align-bottom">{buyer.percentage}</span>
                                <span className="web-h-3 align-bottom">{buyer.count}</span>
                            </div>
                        </div>

                        {index < (buyersData.length - 1) && <div className="w-full border-05p "></div>}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default BuyersStats;
