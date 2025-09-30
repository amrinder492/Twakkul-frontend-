import PropertyDetails from '@/components/DetailsPage/PropertyDetails'
import SliderDetail from '@/components/DetailsPage/SliderDetail'
import LegalAndLocationSidebar from '@/components/Developer/LegalAndLocationSidebar'
import React from 'react'

const page = () => {
  return (
    <div className='flex-c gap-3'>
      <div className="w-full overflow-hidden">
      <SliderDetail/>
      </div>

      <div className="w-full h-fit ">
        <div className="flex max-md:flex-wrap justify-between gap-[72px] mx-auto px-5 xl:px-3 pt-12 pb-10 max-w-[1040px]">
          <PropertyDetails edit={true} />
          <LegalAndLocationSidebar />
        </div>
      </div>
      
      <div className="w-full h-full p-9 ">
        <button className='w-full h-12 sm:h-16 rounded-lg text-center bg-main-blue shadow-[0px_4px_8px_0px_#0000001F] h-2b text-[#FFE6E6] font-PenumbraSansStd'>
        Save Changes
        </button>
      </div>
    </div>
  )
}

export default page
