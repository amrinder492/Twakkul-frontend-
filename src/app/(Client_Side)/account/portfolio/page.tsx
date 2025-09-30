import Link from 'next/link'
import React from 'react'

const Page = () => {
    return (
        <div className="bg-[#F4F3EF] w-full border-1p px-5 sm:px-10 lg:px-[72px] py-4 sm:py-8 lg:py-12 lg:pt-10 flex-c gap-6 ">
            <div className="flex-c w-full h-fit gap-2 ">
                <span className="h-2b text-[#01407E]">Portfolio</span>
                <div className="border-05p w-full"></div>
            </div>

            <div className="w-full flex-c gap-2 ">
                <p className='web-b-2'>Show potential buyers other properties and developments you designed or built outside those featured on Twakkul.</p>

                <div className="flex-c border w-full h-[80px] gap-4 p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px] ">
                    <div className="flex flex-col w-full justify-between h-[36px] gap-[8px] md:h-auto md:gap-[6px]">
                        <div className="h-[28px] w-full flex justify-between gap-[12px] hover:cursor-pointer md:h-auto md:gap-[8px]">
                            <span className="web-h-3">Ellington Upper House</span>
                            <img
                                src="/icons/edit.svg"
                                alt="edit"
                                className="h-[24px] w-[24px] md:h-[20px] md:w-[20px]"
                            />
                        </div>
                        <div className="w-full border-05p"></div>
                    </div>
                </div>

                {Array(8).fill(0).map((e, i) => {
                    return <div key={i} className="flex-c border w-full h-[80px] gap-4 p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px] ">
                        <div className="flex flex-col w-full justify-between h-[36px] gap-[8px] md:h-auto md:gap-[6px]">
                            <div className="h-[28px] w-full flex justify-between gap-[12px] hover:cursor-pointer md:h-auto md:gap-[8px]">
                                <span className="web-h-3">Development / Property {i + 2}</span>
                                <Link href={'/properties/create'} className='cursor-pointer' >
                                <img
                                    src="/icons/pluse.svg"
                                    alt="edit"
                                    className="h-[24px] w-[24px] md:h-[20px] md:w-[20px]"
                                />
                                </Link>
                            </div>
                            <div className="w-full border-05p"></div>
                        </div>
                    </div>
                })}

            </div>

            <button className='w-full h-12 rounded-lg p-1 bg-main-blue text-center shadow-[0px_4px_8px_0px_#0000001F] h-2b  text-[#FFE6E6] !font-PenumbraSansStd'>
                Save
            </button>

        </div>
    )
}

export default Page
