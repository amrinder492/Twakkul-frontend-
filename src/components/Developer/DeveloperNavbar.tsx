'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'


const DeveloperNavbar = () => {

  const pathname = usePathname()
  
  return (
    <>
    {!["details", "create", "add-inventory", "modify-inventory", "inventory" ].some((route) => pathname.includes(route)) &&  <div>
        {/* // first Part */}
        <div className="w-full bg-[#F4F3EF] border-1p border-t-0 h-10 pt-[14px] px-5 md:px-9 flex gap-1 box-border">
           <div className="h-6 min-w-[302px] flex gap-6 font-PenumbraSansStd text-[11px] md:text-[13px]  max-md:text-[10px]leading-[21px] tracking-[3%] text-[#717375] uppercase">

            <div className={` ${pathname.includes('dashboard') && 'text-[#01407E] ' }`}>
            <Link href={'/properties/dashboard'} >Dashboard</Link>
            {pathname.includes('dashboard') && <div className="h-1 w-full bg-[#0259B0]"></div>}
            </div>

            <div className={` ${pathname.includes('off-plan') && 'text-[#01407E] ' }`}>
            <Link href={'/properties/off-plan'} >
            Off PLan
            </Link>
            {pathname.includes('off-plan') && <div className="h-1 w-full bg-[#0259B0]"></div> }
            </div>

            <div className={` ${pathname.includes('ready') && 'text-[#01407E] ' }`}>
            <Link href={'/properties/ready'} >
            Secondary
            </Link>
            {pathname.includes('ready') && <div className="h-1 w-full bg-[#0259B0]"></div> }
            </div>

            <div className={` ${pathname.includes('drafts') && 'text-[#01407E] ' }`}>
            <Link href={'/properties/drafts'} >
            Drafts
            </Link>
            {pathname.includes('drafts') && <div className="h-1 w-full bg-[#0259B0]"></div> }
            </div>


           </div>
        </div>
    </div>}
    </>
  )
}

export default DeveloperNavbar
