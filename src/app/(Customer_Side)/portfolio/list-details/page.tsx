import SliderDetail from '@/components/DetailsPage/SliderDetail'
import React from 'react'
import PropertyDetails from '@/components/DetailsPage/PropertyDetails'
import CommunitySection from '@/components/DetailsPage/CommunitySection'
import DeveloperDetails from '@/components/DetailsPage/DeveloperDetails'
// import ApartmentListing from '@/components/DetailsPage/ApartmentListing'
// import InvestmentCalculator from '@/components/DetailsPage/InvestmentCalculator'
import PortfolioApartmentListing from '@/components/Portfolio/PortfolioApartmentListing'
import PortFolioListDetailsChart from '@/components/DetailsPage/PortFolioListDetailsChart'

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
      <PortfolioApartmentListing/>
      </div>
      <div className="z-10">
      <PortFolioListDetailsChart/>
      
      </div>
        

      <CommunitySection/>
      <div className="w-full overflow-hidden">
      <SliderDetail/>
      </div>
    </div>
  )
}

export default page
