'use client';

import Image from "next/image";
import Link from "next/link";
import ApartmentListing, { showList } from "../DetailsPage/ApartmentListing";
import { useState } from "react";
// import ChartsDetailPage from "../DetailsPage/ChartsDetailPage";
import PopUpReturnOnInvestment from "../DetailsPage/PopUpReturnOnInvestment";
// import { FaRegHeart } from "react-icons/fa";
// import { FaBuilding, FaClock, FaRulerCombined } from "react-icons/fa";

interface PropertyCardProps {
    image: string;
    logo: string;
    name: string;
    location: string;
    floors: number;
    units: number;
    completionDate: string;
    price: string;
    paymentPlans: number;
    roi: string;
}

const PropertyCard: React.FC<Partial<PropertyCardProps>> = ({
    // image,
    // logo,
    name,
    location,
    floors,
    units,
    completionDate,
    price,
    paymentPlans,
    roi,
}) => {

    const [startPriceShow, setStartPriceShow] = useState(false)
    const [paymenyPlanShow, setPaymenyPlanShow] = useState(false)
    const [chartsDetailPageShow, setChartsDetailPageShow] = useState(false)
    return (
        <div className="bg-white shadow-[0px_0px_18px_0px_#00000014] rounded-[4px] overflow-hidden w-full min-w-[352px] max-lg:max-w-[330px] lg:max-w-[378px] h-full flex flex-col flex-shrink border-[1px] border-[#E6E6E6] pt-7">

            <div className=" h-full w-full space-y-3">

                {/* Header */}
                <div className="max-h-12 h-full gap-3 px-6 flex items-center justify-between ">

                    <div className="flex items-center w-16 h-10 p-4 border-1p bg-black border-black border-1p my-auto space-x-5">

                        <Image
                            src='/temp-images/property1.jpeg'
                            //   src={logo} 
                            alt="Logo"
                            width={56}
                            height={24}
                            //   layout="fill" 
                            //   objectFit="cover"
                            className="object-cover w-full h-6"
                        />
                    </div>

                    <div className="max-h-12 h-full w-full -space-y-[3px]">
                        <h3 className="web-h-2">
                            {name}
                            Project Name
                        </h3>
                        <p className="text-[#717375] web-b-3">
                            {location}
                            Community, City, UAE
                        </p>
                    </div>

                </div>

                {/* Image */}
                <div className="relative w-full h-[235px] overflow-hidden">
                    <Image
                        src='/temp-images/property1.jpeg'
                        // src={image} 
                        alt={name || 'image'}
                        fill
                        objectFit="cover" />
                    <button className="absolute top-3 right-3 bg-white/50 p-2 rounded-full shadow-md">
                        <img src="/icons/heart.svg" alt="heart" className="text-gray-600" />
                    </button>
                </div>
            </div>

            {/* Details */}
            <div className="p-4 pt-0 web-b-4 text-0a">
                <div className="flex flex-wrap justify-between items-center gap-2 lg:gap-4 text-[#0A0A0A] max-h-fit px-2 py-5">
                    <span className="flex items-center justify-between max-w-[75px] w-fit ">

                        <img src="\icons\off_plan.svg" alt="off_plan" className="pr-1" />
                        Off Plan</span>

                    <span className="flex items-center justify-between">
                        <img src="\icons\tower.svg" alt="tower" className="pr-1" />
                        {floors} Floors</span>

                    <span className="flex items-center justify-between">
                        <img src="\icons\keys.svg" alt="keys" className="pr-1" />
                        {units} Units</span>

                    <span className="flex items-center justify-between">
                        <img src="\icons\complition.svg" alt="complition" className="pr-1" />
                        {completionDate}Q4-0909

                    </span>
                    <span className=" flex">
                        <img src="\icons\bed.svg" alt="bed" className="pr-1" />
                        Studio | 1 | 2 | 3 | 4 | 5 | Penthouse
                    </span>
                </div>


                <div className="flex flex-col justify-evenly max-w-[330px] w-full mx-auto max-h-[141px] text-[#0A0A0A] web-b-2 space-y-3">
                    <div className="border-t border-[#D8DCE0] max-w-[330px] w-full">  </div>

                    <button onClick={()=> setStartPriceShow(true)} className="flex justify-between cursor-pointer">
                        <span>Starting Price</span>
                        <button  className="cursor-pointer">
                            <span className="flex gap-2 justify-center items-center web-h-3">AED  67,877,899{price}
                                <img src="/icons/blackRightArrow.svg" alt="rightArrow" className="h-3 w-[7px]" />
                            </span>
                        </button>
                        {startPriceShow && <div onClick={()=> setStartPriceShow(false)} className="w-full h-full min-h-screen fixed top-0 left-0 flex justify-center items-center z-[100] cursor-pointer p-10 bg-black/50">
                        <ApartmentListing page={false} ShowProps={showList.UnitPrice}/>
                        </div>}
                    </button>

                    <div className="border-t border-[#D8DCE0] max-w-[330px] w-full">  </div>

                    <button onClick={()=> setPaymenyPlanShow(true)} className="flex justify-between cursor-pointer">
                        <span>Payment Plans</span>
                        <button onClick={()=> setPaymenyPlanShow(true)} className="flex gap-2 justify-center items-center web-h-3">
                            {paymentPlans} 4
                            <img src="/icons/blackRightArrow.svg" alt="rightArrow" className="h-3 w-[7px]" />
                        </button>
                        {paymenyPlanShow && <div onClick={()=> setPaymenyPlanShow(false)} className="w-full max-w-[1024px] h-full min-h-screen fixed top-0 left-0 flex justify-center items-center z-[100] cursor-pointer p-10 bg-black/50">
                        <ApartmentListing ShowProps={showList.PaymentPlans}/>
                        </div>}
                    </button>

                    <div className="border-t border-[#D8DCE0] max-w-[330px] w-full">  </div>

                    <button onClick={()=> setChartsDetailPageShow(true)} className="flex justify-between cursor-pointer">
                        <span className="flex gap-1 items-center">5 Year ROI <img src="/icons/info.svg" alt="icon"  className="h-4 w-4 "/></span>
                        <button onClick={()=> setChartsDetailPageShow(true)} className="flex gap-2 justify-center items-center web-h-3">
                            {roi} 00 %
                            <img src="/icons/blackRightArrow.svg" alt="rightArrow" className="h-3 w-[7px]" />
                        </button>
                        {chartsDetailPageShow && <div onClick={()=> setChartsDetailPageShow(false)} className="w-full h-full max-h-screen  overflow-y-scroll fixed top-0 left-0 flex justify-center  z-[100] cursor-pointer p-10 px-5 md:px-20 bg-black/50 no-scrollbar">
                            <div className="bg-[#F4F3EF] w-full max-w-[1024px] h-fit max- h- [900px] overflow-y-auto no-scrollbar rounded-lg my-auto">
                                <PopUpReturnOnInvestment/>
                            </div>
                        </div>}
                    </button>

                </div>


            </div>

            {/* CTA */}
            <button className="flex gap-3 items-center w-full h-12 text-white text-left pl-6 bg-g2 ">
                <Link href={`/list-details`} className="flex gap-3 items-center text-left">
                    View Development
                    <img src="/icons/blackRightArrow.svg" alt="rightArrow" className="filter invert brightness-0" />
                </Link>
            </button>
        </div>
    );
};

export default PropertyCard;
