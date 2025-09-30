"use client";
import Image from "next/image";
import Link from "next/link";

const PropertyDetails = ({ edit = false }: { edit?: boolean }) => {
  return (
    <div className="max-w-[616px] w-full xl:max-h-[1084px] flex flex-col gap-8 mx-auto  bg-white  overflow-hidden max-md:px-4">
      {/* Header */}
      <div className="flex justify-between">
        <div className="flex  gap-4 max-h-14 h-full max-w-[306px] w-full">
          <div className="relative h-14 max-w-[92px] w-full rounded-[3px] overflow-hidden">
            <Image
              src="/temp-images/property1.jpeg"
              alt="Property"
              layout="fill"
              objectFit="object-fit"
              className=" object-cover"
            />
          </div>

          <div className="w-[198px] max-h-14 h-full pt-3">
            <h2 className="web-h-0 text-black">Property Name</h2>
            <p className="web-b-3 text-[#717375]">Community, Emirate, UAE</p>
          </div>
        </div>
        {edit && (
          <Link href={"/properties/update/Development"}>
            <div className="rounded-full bg-[#F8F8F8] border-1p !border-[#E6E6E6] h-11 w-11">
              <img
                src="/icons/edit.svg"
                alt="edit"
                className="h-5 w-5 mt-[10px] mx-auto"
              />
            </div>
          </Link>
        )}
      </div>

      {/* Description */}
      <div className="lg:max-h-[270px] text-black web-b-2 ">
        Ideally positioned on the tip of Creek Island and only steps away from
        the shimmering waters, Address Harbour Point occupies a prime location
        within Dubai Creek Harbour. A short walk down the promenade gets you to
        the 5-star Creek Marina in 5 minutes, while a short drive via the
        island&apos;s circular boulevard takes you to Downtown Dubai and Dubai
        International Airport in less than 20 minutes.   In addition to
        overlooking the marvellous creek, these luxurious homes offer you easy
        access to the 5-star Creek Marina and lush Island Park, where you can
        revel in art installations, colourful attractions, wonderful nature and
        other experiences for the whole family.
      </div>

      {/* Features and Amenities */}
      <div className="w-full lg:max-h- [616px] h-full flex flex-col gap-6 overflow-visible">
        <div className="w-full h-fit pt-4 flex-c justify-between gap-2">
          <div className="flex justify-between items-start">
            <h3
              className={`${
                edit ? "text-[#01407E]" : "text-[#AD0505]"
              } h-2b uppercase font-PenumbraSansStd`}
            >
              Features and amenities
            </h3>
            {edit && (
              <Link href={"/properties/update/Features"}>
                <img
                  src="/icons/edit.svg"
                  alt="edit"
                  className="h-5 w-5  mx-auto"
                />
              </Link>
            )}
          </div>
          <div className="border-05p"></div>
        </div>

        <div className=" flex flex-col gap-9">
          <div className="flex flex-wrap gap-3 lg:gap-6">
            {/* //   Units    */}
            <div
              className={`w-full max-w-[296px] min-w-[264px] flex flex-col gap-4  ${
                edit && " !max-w-[264px]"
              }`}
            >
              <h3 className="text-[19px] h-7 text-[#0D1215] web-h-2">Units</h3>
              <div className="flex flex-col  gap-3  text-sm text-[#0A0A0A]">
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Appliances.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  Kitchen Appliances
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Airconditioning.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  Air Conditioning
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Balcony.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  Balconies
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons/kitchen.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  View of Dubai Canal
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/City_View.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  Views of Dubai City
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Car_parking.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  Designated Parking
                </div>
              </div>
            </div>

            {/* //   Building  */}
            <div
              className={`w-full max-w-[296px] flex flex-col gap-4  ${
                edit && " !max-w-[264px]"
              }`}
            >
              <h3 className="text-[19px] h-7 text-[#0D1215] web-h-2">
                Building
              </h3>
              <div className="flex flex-col  gap-3 text-sm text-[#0A0A0A]">
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Security.svg"
                    alt="logo"
                    className="h-5 w-5 web-b-2"
                  />
                  24 hr Security
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Lifts.svg"
                    alt="logo"
                    className="h-5 w-5 web-b-2"
                  />
                  6 High Speed Lifts
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Landscaping.svg"
                    alt="logo"
                    className="h-5 w-5 web-b-2"
                  />
                  Gardens
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Electric_Car_Charging.svg"
                    alt="logo"
                    className="h-5 w-5 web-b-2"
                  />
                  Electric Car Charging
                </div>
              </div>
            </div>
          </div>

          <div className="flex max-lg:flex-wrap gap-6 h-full">
            {/* //   Recreation    */}
            <div
              className={`w-full max-w-[296px] flex flex-col  gap-4  ${
                edit && " !max-w-[264px]"
              }`}
            >
              <h3 className="text-[19px] h-7 text-[#0D1215] web-h-2">
                Recreation
              </h3>
              <div className="flex flex-col h-full gap-3 text-sm text-[#0A0A0A]">
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Swimming_Pool.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  Shared Swimming Pool
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Relax_Sun_Deck.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  Sun Deck
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Childrens_Play.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  Children’s Play Area
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Gym.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  Gym
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Sauna.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  Sauna
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Amenities-and-Features/Tennis.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  Padel Tennis Courts
                </div>
              </div>
            </div>

            {/* //   Locality  */}
            <div
              className={`w-full max-w-[296px] min-w-[264px] flex flex-col  gap-4  ${
                edit && " !max-w-[269px]"
              }`}
            >
              <h3 className="text-[19px] h-7 text-[#0D1215] web-h-2">
                Locality
              </h3>
              <div className="flex flex-col gap-3 text-[#0A0A0A]">
                <div className="whitespace-nowrap flex items-center gap-3 h-[27px] w-full web-b-2">
                  <img
                    src="/icons-svg/SVG-Filters-Property-Listing-Screens/Burj_Khalifa_2 5.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  15 mins from Downtown Dubai
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Filters-Property-Listing-Screens/landing 1.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  15 mins from DXB Airport
                </div>
                <div className="flex items-center gap-3 h-[27px] web-b-2">
                  <img
                    src="/icons-svg/SVG-Filters-Property-Listing-Screens/train 1.svg"
                    alt="logo"
                    className="h-5 w-5"
                  />
                  5 mins from Dubai Metro
                </div>
                {/* <div className="flex gap-3 h-[27px] web-b-2">
                        <img src="/icons/kitchen.svg" alt="logo" className='h-5 w-5'/>
                        View of Dubai Canal
                    </div> */}
              </div>
            </div>
          </div>
        </div>

        {/* Location Info */}
        {/* <div className="p-4 border-t">
        <h3 className="text-md font-semibold text-gray-800 mb-2">Location</h3>
        <div className="text-sm text-gray-600">
          <p>📍 15 mins from Downtown Dubai</p>
          <p>✈️ 15 mins from DXB Airport</p>
          <p>🚆 5 mins from Dubai Metro</p>
        </div>
      </div> */}
      </div>
    </div>
  );
};

export default PropertyDetails;
