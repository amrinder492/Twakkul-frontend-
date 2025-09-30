'use client'

import SearchBarRevenueProperty from '@/components/Developer/revenue/SearchBarRevenueProperty';
import React from 'react'

const Page = () => {

    // Sample Data
    const data = [
        { date: "12.10.24", type: "Broker Fee", invoice: "123456789", payee: "Twakkul", amount: "000,000,000", due: "12.10.24", status: "Overdue" },
        { date: "12.10.24", type: "Broker Fee", invoice: "123456789", payee: "Twakkul", amount: "000,000,000", due: "12.10.24", status: "Overdue" },
        { date: "12.10.24", type: "Broker Fee", invoice: "123456789", payee: "Twakkul", amount: "000,000,000", due: "12.10.24", status: "Overdue" },
        { date: "12.10.24", type: "Broker Fee", invoice: "123456789", payee: "Twakkul", amount: "000,000,000", due: "12.10.24", status: "Overdue" },
        { date: "12.10.24", type: "Broker Fee", invoice: "123456789", payee: "Twakkul", amount: "000,000,000", due: "12.10.24", status: "Overdue" },
        { date: "12.10.24", type: "Broker Fee", invoice: "123456789", payee: "Twakkul", amount: "000,000,000", due: "12.10.24", status: "Overdue" },
        { date: "12.10.24", type: "Utility Bill", invoice: "123456789", payee: "DEWA", amount: "000,000,000", due: "12.10.24", status: "Overdue" },
        { date: "12.10.24", type: "Utility Bill", invoice: "123456789", payee: "Etisalat", amount: "000,000,000", due: "12.10.24", status: "Paid" },
        { date: "12.10.24", type: "Marketing", invoice: "123456789", payee: "Properties Are Us", amount: "000,000,000", due: "12.10.24", status: "Overdue" },
        { date: "12.10.24", type: "Marketing", invoice: "123456789", payee: "Properties Are Us", amount: "000,000,000", due: "12.10.24", status: "Overdue" },
        { date: "12.10.24", type: "Marketing", invoice: "123456789", payee: "Properties Are Us", amount: "000,000,000", due: "12.10.24", status: "Overdue" },
        { date: "12.10.24", type: "Marketing", invoice: "123456789", payee: "Properties Are Us", amount: "000,000,000", due: "12.10.24", status: "Overdue" },
        { date: "12.10.24", type: "Utility Bill", invoice: "123456789", payee: "Etisalat", amount: "000,000,000", due: "12.10.24", status: "Paid" },
        { date: "12.10.24", type: "Utility Bill", invoice: "123456789", payee: "Etisalat", amount: "000,000,000", due: "12.10.24", status: "Paid" },
        { date: "12.10.24", type: "Utility Bill", invoice: "123456789", payee: "Etisalat", amount: "000,000,000", due: "12.10.24", status: "Paid" },
    ];

    const properties = [
        {title: "Property Name",location: "The Palm, Dubai, UAE",id: "136",},
        {title: "Property Name",location: "The Palm, Dubai, UAE",id: "157",},
        {title: "Property Name",location: "The Palm, Dubai, UAE",id: "158",},
        {title: "Property Name",location: "The Palm, Dubai, UAE",id: "159",},
        {title: "Property Name",location: "The Palm, Dubai, UAE",id: "160",},
        {title: "Property Name",location: "The Palm, Dubai, UAE",id: "161",},
        {title: "Property Name",location: "The Palm, Dubai, UAE",id: "162",},
        {title: "Property Name",location: "The Palm, Dubai, UAE",id: "163",},
        {title: "Property Name",location: "The Palm, Dubai, UAE",id: "164",},
        {title: "Property Name",location: "The Palm, Dubai, UAE",id: "165",},
      ];


    const handleClick = () => {
        console.log('clicked')
    }

    return (
        <div className='flex w-full' style={{ height: 'calc(100vh - 148px)', overflow: 'hidden' }}>

            {/* left side */}
            <div className="flex flex-col min-w-[360px] gap-4 border-1p pl-3 pt-4 overflow-y-auto no-scrollbar">
                {properties.map((value) => {
                    return (
                        <div className="w-[324px] h-[72px] pl-4" key={value.id}>
                            <div className="flex items-center w-full h-[72px]">
                                <div className="flex items-center w-full h-[72px] gap-[12px]">
                                    <img
                                        src="/temp-images/dcl.jpeg"
                                        alt="property image"
                                        className="w-[92px] h-[56px] rounded-[4px]"
                                    />
                                    <div className="flex flex-col w-full h-[55px] py-[2px]">
                                        <span className="font-SeoulNamsan web-h-2">
                                            {value.title}
                                        </span>
                                        <span className="font-SeoulNamsan web-b-3 text-[#717375]">
                                            {value.location}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex w-[48px] h-[72px] py-3 gap-[4px]">
                                    <span className="font-SeoulNamsan web-h-5 text-[#0A0A0A]">
                                        {value.id}
                                    </span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* // right side */}
            <div className='bg-white px-12 pt-6 pb-9 flex-c gap-5 rounded-[4px] w-full overflow-y-auto no-scrollbar'>
                <SearchBarRevenueProperty/>
                {/* // heading */}
                <div className="w-full flex flex-col gap-2">
                    <div className="flex justify-between w-full pt-5 items-end">
                        <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">
                            Payables
                        </h2>
                        <span className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
                            {/* This Year */}
                            <select className="-mr-2 border-none bg-transparent cursor-pointer appearance-none outline-none w-fit shadow-[0px]">
                                <option className='text-[12px] border-none outline-none'>This Year</option>
                                <option className='text-[12px] border-none outline-none'>Next Year</option>

                            </select>
                            <img src="/icons/arrowBlue.svg" alt="arrowBlue" className='h-[16px] w-3' />
                        </span>
                    </div>
                    <div className="border-05p w-full"></div>
                </div>

                <div className="w-full flex justify-between items-center">
                    <h4 className='web-h-2 text-0a'>Total Payables</h4>
                    <div className="w-fit flex gap-9 items-center web-h-2 text-0a text-right">
                        <h4>AED</h4>
                        <h4>100,999,249,000</h4>
                    </div>
                </div>

                <div className="w-full">
                    <table className="min-w-full bg-white ">
                        {/* Table Header */}
                        <thead className="bg-[#F4F6F9] text-left text-[#01407E] ">
                            <tr className="bg-[#01407E] text-white font-PenumbraSansStd text-[14px] leading-[21px] tracking-[0.03em] align-bottom font-[400] link-2">
                                <th className="p-3">
                                    <img src="/icons/tick-square.svg" alt="icon" className='h-5 w-5' />
                                </th>
                                <th className="p-3 web-l-1 text-left">&#x25b2; DATE</th>
                                <th className="p-3 web-l-1 text-left">&#x25b2; TYPE</th>
                                <th className="p-3 web-l-1 text-left">&#x25b2; INVOICE</th>
                                <th className="p-3 web-l-1 text-left">&#x25b2; Payee</th>
                                <th className="p-3 web-l-1 text-left">&#x25b2; Amount</th>
                                <th className="p-3 web-l-1 text-left">&#x25b2; Due</th>
                                <th className="p-3 web-l-1 text-left whitespace-nowrap">&#x25b2; Status</th>
                                <th className="p-3 web-l-1 text-left whitespace-nowrap">ACTION</th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>
                            {data.map((row, index) => (
                                <tr
                                    key={index}
                                    className={`web-b-2  ${index % 2 === 0 ? "bg-white" : "bg-[#F4F3EF]"} `}
                                >
                                    <td className="px-3 py-[14px] text-center">
                                        <img src="/icons/tick-square-black.svg" alt="icon" className='text-white h-5 w-5' />
                                    </td>
                                    <td className="p-3 text-end">{row.date}</td>
                                    <td className="p-3 text-end">{row.type}</td>
                                    <td className="p-3 text-end">{row.invoice}</td>
                                    <td className="py-3 text-center">{row.payee}</td>
                                    <td className="p-3 text-end">{row.amount}</td>
                                    <td className="p-3 text-end">{row.due}</td>
                                    <td className="p-3 text-end">{row.status}</td>
                                    <td onClick={() => handleClick()} className="py-3 text-[#01407E] cursor-pointer flex items-center gap-3 justify-end px-4">View <img src="/icons/rightArrowBlue.svg" alt="icon" className='h-3 w-[7px]' /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    )
}

export default Page
