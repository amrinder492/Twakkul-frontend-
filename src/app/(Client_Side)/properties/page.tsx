'use client'
import { redirect } from 'next/navigation'
import React,{useEffect} from 'react'

const Page = () => {
  // const router = useRouter()
  useEffect(() => {
    redirect('/properties/dashboard')
  })
  
  return (
    <div>
        {/* <h1 className='text-6xl'>Propery page</h1> */}
    </div>
  )
}

export default Page
