import DownNavbar from '@/components/Developer/small-components/DownNavbar'
import React, { ReactNode } from 'react'

const layout = ({children}: { children : ReactNode}) => {

    const navItems = [
        { label: "Dashboard", href: "/revenue/dasboard", },
        { label: "earnings", href: "/revenue/earnings", },
        { label: "Properties", href: "/revenue/properties", },
        { label: "Payables", href: "/revenue/payables", },
    ];
    
  return (
    <div>
        <DownNavbar
            navItems={navItems}
        />
      {children}
    </div>
  )
}

export default layout
