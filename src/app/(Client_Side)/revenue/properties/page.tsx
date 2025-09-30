import RevenuePropertyCard from '@/components/Developer/revenue/RevenuePropertyCard'
import React from 'react'

const Page = () => {
  return (
    <div className='px-9 py-6 flex justify-center flex-wrap gap-8'>
      {Array(10).fill(0).map((e,i) =>{
        return  <RevenuePropertyCard key={i}/>
        })}
    </div>
  )
}

export default Page
