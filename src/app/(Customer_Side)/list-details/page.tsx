import SliderDetail from '@/components/DetailsPage/SliderDetail'
import React from 'react'
import PropertyDetails from '../../../components/DetailsPage/PropertyDetails'
import CommunitySection from '@/components/DetailsPage/CommunitySection'
import DeveloperDetails from '@/components/DetailsPage/DeveloperDetails'
import ApartmentListing from '@/components/DetailsPage/ApartmentListing'
import ChartsDetailPage from '@/components/DetailsPage/ChartsDetailPage'
// import InvestmentCalculator from '@/components/DetailsPage/InvestmentCalculator'

const page = () => {
  return (
    <div>
      <div className="w-full overflow-hidden">
      <SliderDetail/>
      </div>
      <div className="w-full h-full ">
      <div className="flex flex-wrap justify-center gap-2 mx-auto px-3 pt-12 max-w-[1040px]">
        <PropertyDetails/>
        <DeveloperDetails/>
      </div>
      <ApartmentListing/>
      </div>
      <div className="">
      <ChartsDetailPage/>
      
      </div>
        

      <CommunitySection/>
      <div className="w-full overflow-hidden">
      <SliderDetail/>
      </div>
    </div>
  )
}

export default page
