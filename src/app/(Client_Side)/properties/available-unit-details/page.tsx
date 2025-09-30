import SliderDetail from "@/components/DetailsPage/SliderDetail";
import DetailsComponent from "@/components/Developer/DetailsForAvailableUnitDetailsPage";

const page = () => {
  return (
    <div className="flex flex-col w-full h-auto justify-center items-center">
      {/* slider */}
      <SliderDetail/>
      <DetailsComponent/>

    </div>
  );
};

export default page;
