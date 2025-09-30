
import SideBarOfEarnnings from '@/components/Developer/earnnings/SideBarOfEarnnings'
import React, { ReactNode } from 'react'

const layout = ({ children }: { children: ReactNode }) => {


    return (
        <div className='flex gap-6 py-6 px-9 w-full h-full bg-[#F4F3EF]'>

            {/* // Sider Bar of Earnnings */}
            <div className="max-w-[324px] w-full no-scrollbar overflow-auto bg-white rounded-[4px] border-1p py-6 px-9 flex-c gap-5"
             style={{ maxHeight: "calc(100vh - 148px)" }}>
               <SideBarOfEarnnings />
            </div>

            {/* // children  */}
            <div className="w-full max-h-screen overflow-auto no-scrollbar"  style={{ maxHeight: "calc(100vh - 148px)" }}>
                {children}
            </div>
        </div>
    )
}

export default layout
