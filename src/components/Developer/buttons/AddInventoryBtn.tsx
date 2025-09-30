'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const AddInventoryBtn = ({ link = '/properties/modify-inventory' }: { link?: string }) => {
    const pathname = usePathname()

    return (
        <>
            {['/create','inventory'].some( (e) => pathname.includes(e)) && <Link href={link} className='bg-main-blue w-full h-14 shadow-[0px_4px_8px_0px_#0000001F] rounded-[4px] text-[#FFE6E6] font-PenumbraSansStd h-2b items-center justify-center flex'>
                Add Inventory
            </Link>}
        </>
    )
}

export default AddInventoryBtn
