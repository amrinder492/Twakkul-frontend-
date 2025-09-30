import PropertyCard from "@/components/home/PropertyCard";
import Header from "@/components/main/Header";
import SelectedProperties from "@/components/main/SelectedProperties";
import NavSlider from "@/components/main/NavSlider";

export default function Home() {
  return (
    <div>
      <Header />
      <div className="border-[#D8DCE0] border-[1px] border-t-0">
        <NavSlider />
      </div>

      {/* // SelectedProperties */}
      <SelectedProperties />
      <div className="w-full h-full flex flex-wrap justify-center py-8 xl:py-12 px-4 xl:px-9 gap-4 xl:gap-8 bg-[#F4F3EF]">
        <PropertyCard />
        <PropertyCard />
        <PropertyCard />
        <PropertyCard />
        <PropertyCard />
      </div>
      
    </div>
  );
}
