import AddInventoryForm from '@/components/Developer/AddInventoryForm';
import AddInventoryBtn from '@/components/Developer/buttons/AddInventoryBtn';
import Image from 'next/image'
// import Link from 'next/link'
import React from 'react'

const Page = () => {

  
    return (
        <div className='w-full h-full bg-[#F4F3EF]'>

            {/* //  heading  */}
            <div className="w-full h-20 flex justify-between items-center px-9 web-h-0 text-[#000000]">
                <h3>
                Add / Modify Inventory
                </h3>
                <div className="web-h-3 flex justify-between items-center gap-3">
                    <h4>
                    Add Inventory
                    </h4>
                    <div className="h-11 w-11 rounded-full bg-[#FFFFFF] border-1p-e6 flex items-center justify-center">
                        <img src="/icons/pluse.svg" alt="pluse" className='' />
                    </div>
                </div>
            </div>

            {/* //  Main Container */}
            <div className="w-full h-full px-8 flex gap-6 ">

                {/* //  sidebar container  */}
                <div className=" flex-c h-full gap-6">
                    <div className=" h-full w-[324px] flex-c justify-between  gap-4 rounded-[4px] ">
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

                            <div className="w-full ">
                                <h4 className='text-00 text-[19px] leading-[28px] tracking-[3%] '>
                                    Project Name
                                </h4>
                                <h4 className='text-[#717375] text-[15px] leading-[23px] tracking-[0%] '>
                                    Community, Emirate, UAE
                                </h4>
                            </div>

                        </div>

                        <div className="bg-white w-full flex items-center justify-between h-[76px] border-1p px-9 py-6 text-0a">
                            <h4>Inventory</h4>
                            <img src="/icons/rightArrowGrey.svg" alt="icon" className='w-7 h-[12px]' />
                        </div>

                    </div>
                    <AddInventoryBtn/>
                </div>

                {/* //  right container  */}
                <div className="w-full h-full rounded-[4px] border-1p bg-white py-9 px-12  flex-c gap-9 ">

                    
                    <AddInventoryForm/>
                    
                </div>

            </div>
        </div>
    )
}

export default Page
