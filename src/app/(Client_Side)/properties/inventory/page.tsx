import AddInventoryBtn from '@/components/Developer/buttons/AddInventoryBtn';
import Image from 'next/image'
import Link from 'next/link';
// import Link from 'next/link'
import React from 'react'

const Page = () => {

    interface Property {
        id: string;
        unit: string;
        type: string;
        qty: string;
        currency: string;
        price: string;
    }

    const properties: Property[] = [
        { id: "00", unit: "Studio", type: "A", qty: "000", currency: "AED", price: "749,000" },
        { id: "01", unit: "1 Bed Apartment", type: "A", qty: "000", currency: "AED", price: "1,749,000" },
        { id: "02", unit: "1 Bed Apartment", type: "B", qty: "000", currency: "AED", price: "1,949,000" },
        { id: "03", unit: "1 Bed Apartment", type: "C", qty: "000", currency: "AED", price: "2,149,000" },
        { id: "04", unit: "2 Bed Apartment", type: "A", qty: "000", currency: "AED", price: "4,149,000" },
        { id: "05", unit: "2 Bed Apartment", type: "B", qty: "000", currency: "AED", price: "6,149,000" },
        { id: "06", unit: "3 Bed Apartment", type: "A", qty: "000", currency: "AED", price: "8,149,000" },
        { id: "07", unit: "3 Bed Apartment", type: "B", qty: "000", currency: "AED", price: "8,149,000" },
        { id: "08", unit: "4 Bed Apartment", type: "A", qty: "000", currency: "AED", price: "8,149,000" },
        { id: "09", unit: "4 Bed Townhouse", type: "A", qty: "000", currency: "AED", price: "8,149,000" },
        { id: "10", unit: "4 Bed Townhouse", type: "B", qty: "000", currency: "AED", price: "8,149,000" },
        { id: "11", unit: "5 Bed Penthouse", type: "B", qty: "000", currency: "AED", price: "8,149,000" },
    ];

    return (
        <div className='w-full h-full bg-[#F4F3EF]'>

            {/* //  heading  */}
            <div className="w-full min-h-20 flex justify-between items-center px-9">
                <h3 className='text-[24px] web-h-0 text-00'>
                    Inventory
                </h3>
                <div className="web-h-3 text-[17px] flex justify-between items-center gap-3">
                    <h4>
                        Add Development / Property
                    </h4>
                    <div className="h-11 w-11 rounded-full bg-[#FFFFFF] border-1p-e6 flex items-center justify-center">
                        <img src="/icons/pluse.svg" alt="pluse" className='mx-auto m-[10px]' />
                    </div>
                </div>
            </div>

            {/* //  Main Container */}
            <div className="w-full h-full px-8 flex gap-6 ">

                {/* //  sidebar container  */}
                <div className=" flex-c h-full gap-6">
                    <div className=" h-full w-[324px] flex-c justify-between gap-4 rounded-[4px] ">
                        <div className="w-full h-full flex-c gap-4">
                            <div className="w-full">
                                <div className="relative w-full h-[197px] rounded-[3px] ">
                                    <Image
                                        src={'/temp-images/property1.jpeg'}
                                        alt=''
                                        fill 
                                        style={{ objectFit: 'contain' }}
                                    />
                                </div>
                            </div>

                            <div className="w-full flex flex-col">
                                <h4 className='text-00 text-[19px] leading-[28px] tracking-[3%] '>
                                    Project Name
                                </h4>
                                <h4 className='text-[#717375] text-[15px] leading-[23px] tracking-[0%] '>
                                    Community, Emirate, UAE
                                </h4>
                            </div>

                        </div> 
                    </div>
                    <div className="bg-white w-full flex items-center justify-between h-[76px] border-1p px-9 py-6 text-0a">
                            <h4>Inventory</h4>
                            <img src="/icons/rightArrowGrey.svg" alt="icon" className='w-7 h-[12px]' />
                        </div>

                    <AddInventoryBtn/>
                    
                </div>

                {/* //  right container  */}
                <div className="w-full h-full rounded-[4px] border-1p bg-white py-9 px-12  flex-c gap-9 ">

                    <div className="w-full h-7 flex justify-between web-h-0">
                        <h4>Total Units</h4>
                        <h4>257</h4>
                    </div>

                    <div className="w-full">
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left text-sm">
                                <thead>
                                    <tr className="bg-main-blue text-[#F4F3EF] web-l-3 text-center font-PenumbraSansStd">
                                        <th className="p-3 link-3">SI</th>
                                        <th className="p-3 link-3">UNIT</th>
                                        <th className="p-3 link-3">TYPE</th>
                                        <th className="p-3 link-3">QTY</th>
                                        <th className="p-3 link-3">SALE PRICE</th>
                                    </tr>
                                </thead>
                                <tbody className='web-l-3 gap-4'>
                                    {properties.map((property) => (
                                        <tr key={property.id} className="border-b-[1px] border-[#D8DCE0] py-4">
                                            <td className="px-3 py-4 web-b-2">{property.id}</td>
                                            <td className="px-3 py-4 web-b-2">{property.unit}</td>
                                            <td className="px-3 py-4 web-b-2">{property.type}</td>
                                            <td className="px-3 py-4 web-b-2">{property.qty}</td>
                                            <td className=" py-4 w-full mx-auto flex justify-center web-b-2">
                                                <div className='flex gap-5 items-center'>
                                                    <div className='flex gap-3 items-center'>
                                                    <h4>{property.currency} </h4>
                                                    <h4 className='w-[100px] text-right'>{property.price}</h4>
                                                    </div>
                                              
                                               <Link href={'/properties/inventory/details'}> <img src="/icons/rightArrowGrey.svg" alt="icon" className='h-[12px] w-[7px]'/> </Link>
                                                </div>
                                              
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Page
