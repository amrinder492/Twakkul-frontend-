import PortfolioNavbar from '@/components/Portfolio/PortfolioNavbar'
import React, { ReactNode } from 'react'

const layout = ({children}:{children:ReactNode}) => {
  return (
    <div>
    <PortfolioNavbar/>
      {children}
    </div>
  )
}

export default layout
