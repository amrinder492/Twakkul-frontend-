import SearchBarRevenueProperty from '@/components/Developer/revenue/SearchBarRevenueProperty'
import SideBarOfRevenueProperty from '@/components/Developer/revenue/SideBarOfRevenueProperty'
import React, { ReactNode } from 'react'

const layout = ({children}: {children: ReactNode}) => {
  return (
    <div className='flex gap-6 py-6 px-9 bg-[#F4F3EF] w-full' style={{ height: 'calc(100vh - 148px)', overflow: 'hidden' }}>
      <div className="w-full max-w-[324px] h-full overflow-auto no-scrollbar">
        <SideBarOfRevenueProperty/>
      </div>
      
      <div className="w-full min-w-[65%] flex-c gap-4 h-full overflow-auto no-scrollbar">
        <SearchBarRevenueProperty/>
        {children}
      </div>
    </div>
  )
}

export default layout
