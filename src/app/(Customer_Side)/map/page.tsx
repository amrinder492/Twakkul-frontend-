import Map from '@/components/home/Map'
import NavSlider from '@/components/main/NavSlider'
import SelectedProperties from '@/components/main/SelectedProperties'
import React from 'react'

const page = () => {
  return (
    <div>
      <div className="border-[#D8DCE0] border-[1px] border-t-0">
        <NavSlider />
      </div>
      <SelectedProperties />
      <Map/>
    </div>
  )
}

export default page
