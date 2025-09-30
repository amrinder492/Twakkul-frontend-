'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'


const ReferralNavbar = () => {

  const path = usePathname()
  return (
    <div className=' sticky md:top-[108px] z-50'>
        {/* // first Part */}
        <div className="w-full bg-[#F4F3EF] border-1p border-t-0 h-10 pt-[14px] px-5 md:px-9 flex gap-1 box-border">
           <div className="h-6 w-[302px] flex gap-6 font-PenumbraSansStd text-[11px] md:text-[13px]  max-md:text-[10px]leading-[21px] tracking-[3%] text-[#717375]">

            <div className={` ${path.includes('dashboard') && 'text-[#AD0505] ' }`}>
            <Link href={'/referrals/dashboard'} >Dashboard</Link>
            {path.includes('dashboard') && <div className="h-1 w-full bg-[#AD0505]"></div>}
            </div>

            <div className={` ${path.includes('/referrals/referrals') && 'text-[#AD0505] ' }`}>
            <Link href={'/referrals/referrals'} >Referrals</Link>
            {path.includes('/referrals/referrals') && <div className="h-1 w-full bg-[#AD0505]"></div> }
            </div>

            <div className={` ${path.includes('commission') && 'text-[#AD0505] ' }`}>
            <Link href={'/referrals/commission'} >Commission</Link>
            {path.includes('commission') && <div className="h-1 w-full bg-[#AD0505]"></div> }
            </div>

            <div className={` ${path.includes('credits') && 'text-[#AD0505] ' }`}>
            <Link href={'/referrals/credits'} >Credits</Link>
            {path.includes('credits') && <div className="h-1 w-full bg-[#AD0505]"></div> }
            </div>


           </div>
        </div>
    </div>
  )
}

export default ReferralNavbar
