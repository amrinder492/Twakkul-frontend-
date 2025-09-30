'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'


// enum active{ 
//     PURCHASED= 'PURCHASED',
//     Enquired= 'Enquired',
//     SAVED= 'SAVED',
//     SELLING= 'SELLING',
// }

const PortfolioNavbar = () => {

  const path = usePathname()
    // const [isActive, setIsActive] = useState<active>( active.PURCHASED )
  return (
    <div className={`block sticky z-40 top-[108px] w-full   ${path.endsWith('list-details') && 'hidden'}`}>
        {/* // first Part */}
        <div className="w-full bg-[#F4F3EF] border-b h-10 pt-[14px] px-9 flex gap-1 box-border">
           <div className="h-6 w-[302px] flex gap-6 font-PenumbraSansStd text-[13px] leading-[21px] tracking-[3%] text-[#717375]">

            <div className={` ${path.includes('purchased') && 'text-[#AD0505] ' }`}>
            <Link href={'/portfolio/purchased'} >PURCHASED</Link>
            {path.includes('purchased') && <div className="h-1 w-full bg-[#AD0505]"></div>}
            </div>

            <div className={` ${path.includes('enquired') && 'text-[#AD0505] ' }`}>
            <Link href={'/portfolio/enquired'} >Enquired</Link>
            {path.includes('enquired') && <div className="h-1 w-full bg-[#AD0505]"></div> }
            </div>

            <div className={` ${path.includes('saved') && 'text-[#AD0505] ' }`}>
            <Link href={'/portfolio/saved'} >SAVED</Link>
            {path.includes('saved') && <div className="h-1 w-full bg-[#AD0505]"></div> }
            </div>

            <div className={` ${path.includes('selling') && 'text-[#AD0505] ' }`}>
            <Link href={'/portfolio/selling'} >SELLING</Link>
            {path.includes('selling') && <div className="h-1 w-full bg-[#AD0505]"></div> }
            </div>


           </div>
        </div>

        {/* // Second Part */}
        
    </div>
  )
}

export default PortfolioNavbar
