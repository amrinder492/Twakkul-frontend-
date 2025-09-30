// import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const LegalAndLocationSidebar = () => {
    
    const legalStatus = [
        {title:"Freehold / Leasehold ", value: 'Leasehold'}, 
        {title:"Off Plan / Ready ", value: 'Off Plan'}, 
        {title:"RERA Project Number", value: '1234-456'}, 
        {title:"Building Permit", value: '1234-456'}, 
        { title: 'Status', value: 'Launched / Selling' }
    ];

    const location = [
        { title:'Plot Number', value: '3645A'},
        { title:'Building Number', value: '7892453'},
        { title:'Makani Number', value: '1234E 456W'},
        { title:'Building Name ', value: 'Upper House'},
        { title:'Street / Road ', value: 'Orchard Avenue'},
    ]
    return (
        <div className="max-w-[390px]  w-full h-full lg:max-h- [1066px] flex flex-col gap-9  ">
            {/* // first  */}
            <div className='max-w-[340px] min-w-[324px] w-full h-full flex flex-col gap-6 px-6 pb-5 pt-4 border-1p border-[#E6E6E6] shadow-[0px_0px_18px_0px_#00000014]'>

                {/* // heading  */}
                <div className="flex-c pt-4 gap-2">
                        <Link href={'/properties/update/Legal'} className="flex justify-between h-6 items-center">
                            <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">
                            Legal Status
                            </h2>
                            
                            <img src="/icons/edit.svg" alt="edit" className='h-5 w-5' />
                        
                        </Link>
                        <div className="border-05p"></div>
                </div>

                <div className="w-full flex-c gap-4">

                    {legalStatus.map((e,i )=>{ return <>
                    <div className="w-full flex justify-between text-0a text-[17px]">
                        <h4 className='web-b-2 '>
                        {e.title}
                        </h4>
                        <h4 className='web-h-3 hori-r'>
                        {e.value}
                        </h4>
                    </div>

                    {i < 4 && <div className="w-full border-05p"></div>}
                    </>
                    })}
                </div>
               
            </div>
             
            {/* // second */}
            <div className='max-w-[340px] min-w-[324px] w-full h-full flex flex-col gap-6 px-6 pb-5 pt-4 border-1p border-[#E6E6E6] shadow-[0px_0px_18px_0px_#00000014]'>

                {/* // heading  */}
                <div className="flex-c gap-2">
                        <div className="flex justify-between pt-4">
                            <h2 className="h-2b text-[#01407E] font-PenumbraSansStd">
                            Location
                            </h2>
                            <Link href={'/properties/update/Location'} className="md:text-[15px] text-[13px] leading-[21px] tracking-[-0.2%] text-0a flex gap-3 items-center">
                            <img src="/icons/edit.svg" alt="edit" className='h-5 w-5  mx-auto' />
                            </Link>
                        </div>
                        <div className="border-05p"></div>
                </div>

                <div className="w-full flex-c gap-4">

                    {location.map((e,i )=>{ return <>
                    <div className="w-full flex justify-between text-0a text-[15px] md:text-[17px]">
                        <h4 className='web-b-2 '>
                        {e.title}
                        </h4>
                        <h4 className='web-h-3'>
                        {e.value}
                        </h4>
                    </div>

                    {i < 4 && <div className="w-full border-05p"></div>}
                    </>
                    })}
                </div>

                {/* // Map  */}
                <div className="w-full h-[271px] rounded-lg overflow-hidden">
                <iframe src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d462700.41847825!2d55.1934191!3d25.0392652!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1741249198078!5m2!1sen!2sin" 
                allowFullScreen={true} loading="lazy" 
                className='h-full w-full'
                referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>
               
            </div>

        </div >
    )
}

export default LegalAndLocationSidebar
