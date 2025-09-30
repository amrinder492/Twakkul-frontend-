'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const SideBarOfRevenueProperty = () => {

  const pathname = usePathname()
  return (
    <div className='max-w-[324px] min-w-[300px] w-full flex-c gap-2 '>

      <div className="w-full min-h-[283px] h-fit rounded-[4px] overflow-hidden border-1p pb-5 flex-c gap-5 bg-white">
        <div className="relative w-full h-[200px]">
          <Image
            src='/temp-images/property1.jpeg'
            alt='property'
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className="w-full px-6 min-h-[51px] h-fit flex-c text-00">
          <h4 className='web-h-2'>Project Name</h4>
          <h4 className='web-b-3 text-[#717375]'>Community, Emirate, UAE</h4>
        </div>
      </div>

      <div className="w-full min-h-[73px] h-full flex flex-wrap gap-1 justify-between items-center bg-white px-6 border-05p rounded-[4px]">
        <div className="h-11 items-center w-10 flex-c gap-1">
          <h4 className='web-h-3 text-0a '>100%</h4>
          <h5 className='link-2 text-[#717375]'>GPM</h5>
        </div>
        <div className="h-[34px] w-0 border-05p my-auto"></div>
        <div className="h-11 items-center w-10 flex-c gap-1">
          <h4 className='web-h-3 text-0a '>100%</h4>
          <h5 className='link-2 text-[#717375]'>GPM</h5>
        </div>
        <div className="h-[34px] w-0 border-05p my-auto"></div>
        <div className="h-11 items-center w-10 flex-c gap-1">
          <h4 className='web-h-3 text-0a '>100%</h4>
          <h5 className='link-2 text-[#717375]'>GPM</h5>
        </div>
        <div className="h-[34px] w-0 border-05p my-auto"></div>
        <div className="h-11 items-center w-10 flex-c gap-1">
          <h4 className='web-h-3 text-0a '>100%</h4>
          <h5 className='link-2 text-[#717375]'>GPM</h5>
        </div>
        <div className="h-[34px] w-0 border-05p my-auto"></div>
        <div className="h-11 items-center w-10 flex-c gap-1">
          <h4 className='web-h-3 text-0a '>100%</h4>
          <h5 className='link-2 text-[#717375]'>GPM</h5>
        </div>
      </div>

      <div className="w-full h-full rounded-[4px] p-6 flex-c gap-4 border-05p web-b-2 text-0a bg-white">
        <Link href={'/revenue/properties/income-statement'} className="w-full min-h-7 h-fit flex justify-between items-center">
          <h4 className={`${pathname.includes('income-statement') && ' text-[#01407E] web-h-2'}`}>Income Statement</h4>
          <img src={!pathname.includes('income-statement') ? "/icons/rightArrowGrey.svg" : "/icons/rightArrowBlue.svg"} alt="icon" />
        </Link>
        <div className="w-full border-05p "></div>
        <Link href={'/revenue/properties/net-revenue'} className="w-full min-h-7 h-fit flex justify-between items-center">
          <h4 className={`${pathname.includes('net-revenue') && ' text-[#01407E] web-h-2'}`}>Revenue</h4>
          <img src={!pathname.includes('net-revenue') ? "/icons/rightArrowGrey.svg" : "/icons/rightArrowBlue.svg"} alt="icon" />
        </Link>
        <div className="w-full border-05p "></div>
        <Link href={'/revenue/properties/cost-of-good-sold'} className="w-full min-h-7 h-fit flex justify-between items-center">
          <h4 className={`${pathname.includes('cost-of-good-sold') && ' text-[#01407E] web-h-2'}`}>Cost of Good Sold (COGS)</h4>
          <img src={!pathname.includes('cost-of-good-sold') ? "/icons/rightArrowGrey.svg" : "/icons/rightArrowBlue.svg"} alt="icon" />
        </Link>
        <div className="w-full border-05p "></div>
        <Link href={'/revenue/properties/operating-expenses-opex'} className="w-full min-h-7 h-fit flex justify-between items-center">
          <h4 className={`${pathname.includes('operating-expenses-opex') && ' text-[#01407E] web-h-2'}`}>Operating Expenses OPEX</h4>
          <img src={!pathname.includes('operating-expenses-opex') ? "/icons/rightArrowGrey.svg" : "/icons/rightArrowBlue.svg"} alt="icon" />
        </Link>
        <div className="w-full border-05p "></div>
        <Link href={'/revenue/properties/other-expenses'} className="w-full min-h-7 h-fit flex justify-between items-center">
          <h4 className={`${pathname.includes('other-expenses') && ' text-[#01407E] web-h-2'}`}>Other Expenses</h4>
          <img src={!pathname.includes('other-expenses') ? "/icons/rightArrowGrey.svg" : "/icons/rightArrowBlue.svg"} alt="icon" />
        </Link>
      </div>

    </div>
  )
}

export default SideBarOfRevenueProperty
