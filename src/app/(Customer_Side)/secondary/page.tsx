// import Map from "@/components/home/Map";
import PropertyCard from "@/components/home/PropertyCard";
// import Header from "@/components/main/Header";
// import LandingPage from "@/components/main/LandingPage";
import SelectedProperties from "@/components/main/SelectedProperties";
// import SignupForm from "@/components/auth/SignupForm";
// import Image from "next/image";
import NavSlider from "@/components/main/NavSlider";


const page = () => {
  return (
    <div>
        <div className="border-[#D8DCE0] border-[1px] border-t-0">
       <NavSlider/>
       </div>

       {/* // SelectedProperties */}
       <SelectedProperties/>

       <div className="w-full h-full flex flex-wrap justify-center py-8 xl:py-12 px-4 xl:px-9 gap-4 xl:gap-8 bg-[#F4F3EF] flex-shrink">
      <PropertyCard/>
      <PropertyCard/>
      <PropertyCard/>
      <PropertyCard/>
      <PropertyCard/>
     </div>
      
    </div>
  )
}

export default page
