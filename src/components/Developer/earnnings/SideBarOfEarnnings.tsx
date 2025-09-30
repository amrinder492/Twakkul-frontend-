'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'


const SideBarOfEarnnings = () => {
    const pathname = usePathname()

    const data = [
        { text: 'summary', link: '' },
        { text: 'Gross Revenue', link: 'gross-revenue' },
        { text: 'Net Revenue', link: 'net-revenue' },
        { text: 'Accounts Receivables', link: 'accounts-receivables' },
        { text: 'Gross Profit', link: 'gross-profit' },
        { text: 'Operating Profit', link: 'operating-profit' },
        { text: 'Capital Expenditure', link: 'capital-expenditure' },
        { text: 'Cost of Goods Sold', link: 'cost-of-goods-sold' },
        { text: 'Operating Expenses', link: 'operating-expenses' },
    ]
    return (
        <div className="max-w-[252px] w-full flex-c gap-5">
            {data.map((item, index) => {
                return <React.Fragment key={index}>

                    <Link href={`/revenue/earnings/${item.link}`} >
                        <div className="h-[27px] w-full flex justify-between items-center web-b-2 text-0a ">
                            <h4 className={`capitalize ${pathname.includes(item.link)? ' web-h-2 text-[#01407E]':' web-b-2'}`}> {item.text}</h4>
                            <img src={pathname.includes(item.link) ? "/icons/rightArrowBlue.svg" : "/icons/rightArrowGrey.svg"} alt="icon" className='h-fit my-auto' />
                        </div>
                    </Link>

                    {data.length > (index + 1) && <div className="w-full border-05p"></div>}
                </React.Fragment>
            })}

        </div>
    )
}

export default SideBarOfEarnnings
