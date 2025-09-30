import Image from "next/image";
import Link from "next/link";
// import { FaRegHeart } from "react-icons/fa";
// import { FaBuilding, FaClock, FaRulerCombined } from "react-icons/fa";

interface PropertyCardProps {
  image: string;
  logo: string;
  name: string;
  location: string;
  floors: number;
  units: number;
  completionDate: string;
  price: string;
  paymentPlans: number;
  roi: string;
  arrow: boolean;
}

const PropertyCard: React.FC<Partial<PropertyCardProps>> = ({
  // image,
  // logo,
  name,
  location,
  // floors,
  // units,
  // completionDate,
  price,
  arrow = true,
  // paymentPlans,
  // roi,
}) => {
  return (
    <div className="bg-white shadow-[0px_0px_18px_0px_#00000014] rounded-[4px] overflow-hidden w-full min-w-[332px] max-w-[364px] h-full flex flex-col gap-3 max-h-[608px] justify-between flex-shrink border-[1px] border-[#E6E6E6] pt-6">
      <div className="max-h-[284px] h-full w-full space-y-3">
        {/* Header */}
        <div className="max-h-12 h-full gap-3 px-6 flex items-center justify-between ">
          <div className="flex items-center w-16 h-10 p-4 border-1p bg-black border-black border-1p my-auto space-x-5">
            <Image
              src="/temp-images/property1.jpeg"
              //   src={logo}
              alt="Logo"
              width={56}
              height={24}
              //   layout="fill"
              //   objectFit="cover"
              className="object-contain w-full h-6"
            />
          </div>

          <div className="max-h-12 h-full w-full flex flex-col">
            <h3 className="web-h-2">
              {name}
              Project Name
            </h3>
            <p className="text-[#717375] web-b-3">
              {location}
              Community, City, UAE
            </p>
          </div>
        </div>

        {/* Image */}
        <div className="relative w-full h-48">
          <Image
            src="/temp-images/property1.jpeg"
            // src={image}
            alt={name || "image"}
            layout="fill"
            objectFit="cover"
          />
          <button className="absolute top-3 right-3 bg-white/50 p-2 rounded-full shadow-md">
            <img src="/icons/heart.svg" alt="heart" className="text-gray-600" />
          </button>
        </div>
      </div>

      <div className="flex text-[#0A0A0A] max-h-[28px] h-full px-6 web-h-2 align-bottom pt-2">
        <h3>1 Bed Apartment</h3>
      </div>

      {/* Details */}
      <div className="px-6 py-2">
        <div className="flex flex-col justify-evenly w-full mx-auto text-[#0A0A0A] gap-4">
          <div className="border-t border-[#D8DCE0] w-full"></div>

          <div className="flex justify-between">
            <h3 className="flex gap-[6px] web-b-2 font-SeoulNamsan whitespace-nowrap items-center">
              LIF Growth <img src="/icons/info.svg" alt="info" className="h-4 w-4"/>
            </h3>
            <span className="flex gap-2 web-h-3">
              AED
              <h4>67,877,899{price}</h4>
              {arrow && (
                <img src="/icons/blackRightArrow.svg" alt="rightArrow" />
              )}
            </span>
          </div>

          <div className="border-t border-[#D8DCE0] max-w-[330px] w-full">
          </div>

          <div className="flex justify-between">
            <h3 className="flex gap-[6px] web-b-2 font-SeoulNamsan whitespace-nowrap items-center">
              Current <img src="/icons/info.svg" alt="info" className="w-4 h-4"/>
            </h3>
            <span className="flex gap-2 web-b-2 items-center">
              14.90%
              <img src="/icons/triangle.svg" alt="triangle" className="w-3 h-3"/>
            </span>
            <span className="flex gap-2 items-center web-h-3">
              AED
              <h4>67,877,899{price}</h4>
              {arrow && (
                <img src="/icons/blackRightArrow.svg" alt="rightArrow"/>
              )}
            </span>
          </div>

          <div className="border-t border-[#D8DCE0] max-w-[330px] w-full">
           
          </div>

          <div className="flex justify-between">
            <h3 className="flex gap-2 web-b-2 items-center">
              5Y ROI
              <img src="/icons/info.svg" alt="info" className="h-4 w-4"/>
            </h3>
            <span className="flex gap-2 web-b-2 items-center">
              14.90%
              <img src="/icons/triangle.svg" alt="triangle" className="w-3 h-3"/>
            </span>
            <span className="flex gap-2 web-h-3">
              AED
              <h4>167,877,899{price}</h4>
              {arrow && (
                <img src="/icons/blackRightArrow.svg" alt="rightArrow" />
              )}
            </span>
          </div>
        </div>
      </div>

      {/* CTA */}
      <button className="flex gap-3 items-center w-full h-12 text-white text-start pl-6 bg-g2">
        <Link
          href={`/portfolio/list-details`}
          className="flex gap-3 items-center"
        >
          View Development
          <img
            src="/icons/blackRightArrow.svg"
            alt="rightArrow"
            className="filter invert brightness-0"
          />
        </Link>
      </button>
    </div>
  );
};

export default PropertyCard;
