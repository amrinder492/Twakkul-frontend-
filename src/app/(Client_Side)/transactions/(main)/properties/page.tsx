import OffPlanPropertyCard from '@/components/Developer/OffPlanPropertyCard'
// import PropertyCard from '@/components/home/PropertyCard'
import React from 'react'

const Page = () => {
  return (
    <div className='w-full px-9 py-12 flex flex-wrap justify-center gap-8'>
      {Array(10).fill(0).map((_, index)=>(<OffPlanPropertyCard transactions={true}  tag='Selling' key={index} />))}
    </div>
  )
}

export default Page
