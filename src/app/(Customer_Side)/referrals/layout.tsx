import NewProperty from '@/components/referrals/NewProperty'
import ReferralNavbar from '@/components/referrals/ReferralNavbar'
import React, { ReactNode } from 'react'

const layout = ({children}:{children:ReactNode}) => {
  return (
    <>
    <ReferralNavbar/>
     {/* // Free Money Navbar */}
     <div className="w-full lg:h-[120px] h-24 flex items-center bg-g2">
        <div className=" bg-[url('/icons/navLines.svg')] bg-repeat-x w-full h-full md:px-9 px-5 flex items-center">
          <div className="w-full h-[34px] flex justify-between text-white font-PenumbraSansStd items-center">
            <h3 className=' pt-1 text-[44px] max-md:text-[30px] max-sm:text-[24px] leading-[21px] tracking-[10%] '>
              Free Money
            </h3>
            <div className="flex lg:gap-4 gap-2 w-fit items-center">
              <h3 className='text-[19px] max-sm:text-[12px] max-md:text-[15px] text-[#FFE6E6] leading-[20px] md:leading-[28px] tracking-[3%] pt-2'>
                SHARE YOUR EXCLUSIVE LINK
              </h3>
              <img src="/icons/upload2.svg" alt="upArrow" className='h-5 w-5 2xl:h-8 2xl:w-8' />
            </div>
          </div>
        </div>
     </div>

    {children}
    <NewProperty/>
    </>
  )
}

export default layout
