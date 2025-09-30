import DeveloperNavbar from '@/components/Developer/DeveloperNavbar'
import React, { ReactNode } from 'react'

const layout = ({ children }: { children: ReactNode }) => {
    return (
        <div className='relative '>
            <div className='w-full z-[500] sticky top-[96px] lg:top-[108px]'>
                <DeveloperNavbar />
            </div>
            <div className='z-20'>
                {children}
            </div>
        </div>
    )
}

export default layout
