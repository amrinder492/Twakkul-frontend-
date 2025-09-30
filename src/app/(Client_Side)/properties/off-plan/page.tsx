import OffPlanPropertyCard from '@/components/Developer/OffPlanPropertyCard'
// import Image from 'next/image'
// import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
      <div className="w-full p-5 md:p-9 flex flex-wrap justify-center gap-8">

        {/* // cards  first one use this for map method*/}
        {/* <div className="max-w-[364px] min-w-[352px] w-full max-h-[472px] h-full rounded-lg bg-white pb-2 md:pb-4 flex-c gap-3 md:gap-5 border-1p overflow-hidden">

               <div className="relative">
                 <div className="relative w-full h-[224px] ">
                    <Image
                      src='/temp-images/property1.jpeg'
                      alt=''
                      fill
                      style={{objectFit:'cover'}}
                    />
                  </div>
                  <div className="absolute top-5 left-5 w-[104px] h-9 pt-2 pl-1 bg-[#ffffff50] rounded-[18px] text-[12px] leading-[21px] tracking-[3%] text-00 text-center">
                    <h3>PRESALE EOI</h3>
                  </div>
               </div>

               <div className="w-full max-h-[212px] h-full px-6 flex-c gap-1 md:gap-3 md:text-[17px] text-[15px] leading-[27px] tracking-[-0.25%] text-00">

                  <div className="w-full h-[68px] flex-c justify-between ">
                    <div className="w-full h-12 flex items-center gap-3">
                      <img src="/temp-images/property1.jpeg" alt="logo" className='h-10 w-full max-w-16' />
                      <div className="h-12 w-full ">
                        <h4 className='md:text-[19px] text-[17px] leading-[28px] tracking-[3%] text-00'>
                        Project Name
                        </h4>
                        <h5 className='md:text-[15px] text-[14px] leading-[23px] tracking-[0%] text-[#717375] -mt-1'>
                        Community, City, UAE
                        </h5>
                      </div>
                    </div>

                    <div className="w-full border-05p"></div>
                  </div>

                  <Link href={'/'} className="h-7 w-full flex justify-between items-center">
                    <h4>Property Details and Information</h4>
                    <img src="/icons/rightArrowGrey.svg" alt="rightArrow" className='h-3 w-[7px]' />
                  </Link>

                  <div className="w-full border-05p"></div>

                  <Link href={'/'} className="h-7 w-full flex justify-between items-center">
                    <h4>Inventory and Prices</h4>
                    <img src="/icons/rightArrowGrey.svg" alt="rightArrow" className='h-3 w-[7px]' />
                  </Link>

                  <div className="w-full border-05p"></div>

                  <Link href={'/'} className="h-7 w-full flex justify-between items-center">
                    <h4>Payment Plans</h4>
                    <img src="/icons/rightArrowGrey.svg" alt="rightArrow" className='h-3 w-[7px] ' />
                  </Link>

               </div>
            </div> */}

        {Array(10).fill(0).map(( e, i ) => {
          return <>
            <OffPlanPropertyCard key={i} rounded={false}/>
          </>
        })}



      </div>
    </div>
  )
}

export default page
