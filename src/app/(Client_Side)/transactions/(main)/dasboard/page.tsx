import BuyersStats from '@/components/Developer/BuyersStats';
import ActivityChart from '@/components/Developer/charts/ActivityChart';
import ConversionRates from '@/components/Developer/charts/ConversionRates';
// import InventoryDashboard from '@/components/Developer/InventoryDashboard';
import ListingStats from '@/components/Developer/ListingStats';
// import UnitsBuiltsDashboard from '@/components/Developer/UnitsBuiltsDashboard';
import React from 'react'

const Page = () => {

    const data = [
        { label: "Sold", count: 47, percentage: 8, color: "bg-[#B3E5FC]" },
        { label: "Reserved", count: 900, percentage: 52, color: "bg-[#0259B0]" },
        { label: "Available", count: 403, percentage: 30, color: "bg-[#01264C]" },
    ];

    const properties = [
        {
            id: 1,
            name: "Property Name",
            location: "Community, Emirate, UAE",
            leads: 549,
            sales: 422,
            deadLeads: 127,
            image: "/temp-images/property1.jpeg", // Replace with actual image URL
        },
        {
            id: 2,
            name: "Property Name",
            location: "Community, Emirate, UAE",
            leads: 549,
            sales: 422,
            deadLeads: 127,
            image: "/temp-images/property1.jpeg",
        },
        {
            id: 3,
            name: "Property Name",
            location: "Community, Emirate, UAE",
            leads: 549,
            sales: 422,
            deadLeads: 127,
            image: "/temp-images/property1.jpeg",
        },
        {
            id: 4,
            name: "Property Name",
            location: "Community, Emirate, UAE",
            leads: 549,
            sales: 422,
            deadLeads: 127,
            image: "/temp-images/property1.jpeg",
        },
        {
            id: 5,
            name: "Property Name",
            location: "Community, Emirate, UAE",
            leads: 549,
            sales: 422,
            deadLeads: 127,
            image: "/temp-images/property1.jpeg",
        },
    ];
    const closers = [
        {
            id: 1,
            name: "Property Name",
            location: "Community, Emirate, UAE",
            leads: 549,
            sales: 422,
            deadLeads: 127,
            image: "/temp-images/property1.jpeg", // Replace with actual image URL
        },
        {
            id: 2,
            name: "Property Name",
            location: "Community, Emirate, UAE",
            leads: 549,
            sales: 422,
            deadLeads: 127,
            image: "/temp-images/property1.jpeg",
        },
        {
            id: 3,
            name: "Property Name",
            location: "Community, Emirate, UAE",
            leads: 549,
            sales: 422,
            deadLeads: 127,
            image: "/temp-images/property1.jpeg",
        },
        {
            id: 4,
            name: "Property Name",
            location: "Community, Emirate, UAE",
            leads: 549,
            sales: 422,
            deadLeads: 127,
            image: "/temp-images/property1.jpeg",
        },
    ];


    return (
        <div className='w-full p-2 md:p-5'>

            {/* // Developement Dashboard   */}
            <div className="w-full">
                <div className="flex max-xl:flex-wrap w-full gap-3 p-6 justify-center">

                    {/* Left side container  */}
                    <div className="max-xl:max-w-[912px] xl:w-2/3 w-full flex-c gap-3 justify-">

                        <div className=" bg-[#F4F3EF] max-xl:max-w-[916px] w-full max-h-[328px] h-full p-6 md:p-9 rounded-lg border-1p !border-[#E6E6E6] flex-c gap-5 md:gap-8">
                            <div className="h-[92px] flex-c justify-between  gap-3 mb-4">
                                <div className="flex justify-between items-center w-full h-7 web-h-0">
                                    <h2 className="">Sales Volume</h2>
                                    <span className="">1,350</span>
                                </div>
                                <div className="flex gap-1 w-full">
                                    {data.map((item, index) => (
                                        <div
                                            key={index}
                                            className={`md:h-12 sm:h-8 h-6 ${item.color} rounded-[4px] w-full`}
                                            style={{ width: `${item.percentage}%` }}
                                        ></div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex-c gap-3 ">
                                {data.map((item, index) => (
                                    <div key={index} className="flex justify-between rounded-[4px] w-full items-center text-[17px] md:leading-[27px] tracking-[-0.25%] text-0a mb-2 ">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
                                            {item.label}
                                        </div>
                                        <div className="md:max-w-[40%] max-w-[25%] w-full flex justify-between leading-[28px] tracking-[1%]">
                                            <div className="text-right min-w-7">{item.count}</div>
                                            <div className="text-right">{item.percentage}%</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="w-full max-h-[441px] h-full ">
                            <ActivityChart />
                        </div>

                        {/* // Top Developement */}
                        <div className="flex-c gap-6 max-xl:max-w-[916px] xl:w-full h-fit w-full bg-[#F4F3EF] px-8 pt-6 pb-9 rounded-lg  border-1p !border-[#E6E6E6]">
                            <div className="flex-c gap-2">
                                <div className="flex justify-between pt-4">
                                    <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">Top Developments</h2>
                                    <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
                                        <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px] ">
                                            <option className='text-[12px] border-none outline-none'>This Year</option>
                                            <option className='text-[12px] border-none outline-none'>Next Year</option>

                                        </select>
                                        <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' />
                                    </span>
                                </div>
                                <div className="border-05p"></div>
                            </div>

                            {/* Details  */}
                            <div className="sm:w-full w-[109%] max-sm:max-w-[320px] xl:max-w-full sm:max-w-[840px] h-full flex-c gap-4  mx-auto">
                                {properties.map((property, index) => (
                                    <React.Fragment key={index}>
                                        <div key={property.id} className="min-h-14 h-full w-full flex items-center justify-between gap-5">
                                            <div className="w-full flex gap-4 items-center">
                                                <img src={property.image} alt={property.name} className="md:w-[92px] w-[70px] h-fit md:h-14 rounded-[3px] object-cover" />
                                                <div className="md:ml-4 ml-1 flex flex-col gap-1">
                                                    <p className="web-h-2 max-sm:!text-sm text-00">{property.name}</p>
                                                    <p className="web-b-3 text-[#717375]">{property.location}</p>
                                                </div>
                                            </div>
                                            <div className="w-full max-sm:max-w-[320px] flex justify-between items-center">
                                                <div className="text-center flex-c gap-2">
                                                    <p className="web-h-2">{property.leads}</p>
                                                    <p className="text-gray-600 link-2">LEADS</p>
                                                </div>
                                                <div className="text-center mx-6 flex-c gap-2">
                                                    <p className="web-h-2">{property.sales}</p>
                                                    <p className="text-gray-600 link-2">SALES</p>
                                                </div>
                                                <div className="text-center flex-c gap-2">
                                                    <p className="web-h-2">{property.deadLeads}</p>
                                                    <p className="text-gray-600 link-2">DEAD LEADS</p>
                                                </div>
                                            </div>
                                        </div>
                                        {index < (properties.length - 1) && <div className="w-full border-1p"></div>}
                                    </React.Fragment>
                                ))}
                            </div>


                        </div>

                        {/* // Top closers */}
                        <div className="flex-c gap-6 max-xl:max-w-[916px] xl:max-w-full w-full bg-[#F4F3EF] px-8 pt-6 pb-9 rounded-lg  border-1p !border-[#E6E6E6]">
                            <div className="flex-c gap-2">
                                <div className="flex justify-between pt-4">
                                    <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">Top Closers</h2>
                                    <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
                                        <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px] ">
                                            <option className='text-[12px] border-none outline-none'>This Week</option>
                                            <option className='text-[12px] border-none outline-none'>Next Week</option>

                                        </select>
                                        <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' />
                                    </span>
                                </div>
                                <div className="border-05p"></div>
                            </div>

                            {/* Details  */}
                            <div className="sm:w-full w-[109%] xl:max-w-full sm:max-w-[840px] max-h-[408px] h-full flex-c gap-4 mx-auto">
                                {closers.map((property, index) => (
                                    <React.Fragment key={index}>
                                        <div key={property.id} className="min-h-14 h-full w-full flex items-center justify-between gap-5">
                                            <div className="w-fit flex gap-4 items-center">
                                                <img src={property.image} alt={property.name} className="w-11 h-11 rounded-full " />
                                                <div className="ml-4 flex-1">
                                                    <p className="web-h-2 text-00">{property.name}</p>
                                                    <p className="web-b-3 text-[#717375]">{property.location}</p>
                                                </div>
                                            </div>
                                            <div className="text-center">
                                                <p className="web-h-2 text-00">{property.leads}</p>
                                                <p className="link-2 text-[#717375]">LEADS</p>
                                            </div>
                                            <div className="text-center ">
                                                <p className="web-h-2 text-00">{property.sales}</p>
                                                <p className="link-2 text-[#717375]">SALES</p>
                                            </div>
                                            <div className="text-center">
                                                <p className="web-h-2 text-00">{property.deadLeads}</p>
                                                <p className="link-2 text-[#717375]">Rate</p>
                                            </div>
                                        </div>
                                        {index < (properties.length - 2) ? <div className="w-full border-1p"></div>:""}
                                    </React.Fragment>
                                ))}
                            </div>


                        </div>

                    </div>

                    {/* Right side container */}
                    <div className="xl:w- [440px] max-xl:max-w-[900px] xl:w-1/3 w-full flex-c gap-3 justify-">

                        <BuyersStats />

                        <ConversionRates />

                        <ListingStats />
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Page

