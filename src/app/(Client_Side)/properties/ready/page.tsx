import OffPlanPropertyCard from '@/components/Developer/OffPlanPropertyCard'
import React from 'react'

const Page = () => {
  return (
    <div className="w-full p-5 md:p-9 flex flex-wrap justify-center gap-8">
        {Array(10).fill(0).map(( e, i )=>{
            return <>
            <OffPlanPropertyCard tag='Ready' key={i}  rounded={false} />
            </>
        })}
      
    </div>
  )
}

export default Page
