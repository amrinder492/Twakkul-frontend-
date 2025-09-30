import Image from "next/image";
import React from "react";

const DeveloperDetails = () => {
  return (
    <div className="max-w-[324px] w-full h-full lg:max-h-[1066px] flex flex-col gap-9">
      {/* // first  */}
      <div className="max-w-[324px] w-full max-h-[1066px] flex flex-col gap-6 p-6 border-1p border-[#E6E6E6] bg-[0px_0px_18px_0px_#00000014]">
        {/* // Header */}
        <div className="w-full h-10 flex gap-3 items-center ">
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

          <div className="max-h-[43px] h-full w-full pt-[6px]">
            <h3 className="web-h-3 flex items-center gap-x-[6px] -mt-1 ">
              {/* {name} */}
              Developer Name
              <img
                src="/icons/bluetick.svg"
                alt="bluetick"
                className="h-4 w-4"
              />
            </h3>
            <p className="text-[#717375] web-b-4 -mt-2">
              {/* {location} */}
              Community, City, UAE
            </p>
          </div>
        </div>

        {/* //   details  */}
        <div className="max-h-[368px] h-fit web-b-3 overflow-y-hidden">
          With a net asset value of AED 177.5 Bn (USD 48.3 Bn)*, Emaar
          Properties is among the most admired and valuable real estate
          development companies in the world. Emaar, which has established
          competencies in real estate, retail and shopping malls, hospitality,
          and leisure, shapes new lifestyles through its commitment to design
          excellence, build quality, and timely delivery. Emaar&apos;s
          leadership team is comprised of the industry&apos;s most experienced
          leaders, who have secured our place as one of the world&apos;s
          greatest real estate and lifestyle developers.
        </div>

        <div className="h-9 w-full b-2 text-[#717375]">
          *As of 31st December 2023, and based on the valuation of assets done
          by third party
        </div>
      </div>

      {/* // second */}
      <div className="max-h-[490px] h-full w-full flex flex-col gap-6">
        <div className="">
          <div className="h-7 flex justify-between items-center w-full text-[#0A0A0A] web-h-2">
            Warranties
            <img
              src="/icons/rightArrowBlack.svg"
              alt="rightArrow"
              className="h-3 w-[7px]"
            />
          </div>
          <p className=" text-[#717375] web-b-2">
            Developer&apos;s warranties and guarantees
          </p>
        </div>

        <div className="w-full border-1p "></div>

        <div className="">
          <div className="h-7 flex justify-between items-center w-full text-[#0A0A0A] web-h-2">
            Performance
            <div className="w-fit flex gap-2 justify-center items-center">
              <div className="flex items-center gap-[6px]">
                <h4>3</h4>
                <img
                  src="/icons-svg/SVG-Amenities-and-Features/Lock.svg"
                  alt="lock"
                  className="h-5 w-5"
                />
              </div>

              <img
                src="/icons/rightArrowBlack.svg"
                alt="rightArrow"
                className="h-3 w-[7px]"
              />
            </div>
          </div>
          <p className=" text-[#717375] web-b-2">
            Developer&apos;s Performance Record
          </p>
        </div>

        <div className="w-full border-1p "></div>

        <div className="max-h-[284px] h-full w-full flex flex-col gap-3">
          <div className="text-[#0A0A0A] flex justify-between w-full">
            <h3 className="web-h-2">Properties by Developer</h3>
            <div className="flex items-center text-[#AD0505] gap-[6px] w-fit link-1 ">
              VIEW ALL
              <img src="\icons\rightArrow.svg" alt="rightArrow" />
            </div>
          </div>

          <div className="flex-c gap-2 border-1p rounded-[4px] h-[244px] shadow-[0px_4px_8px_0px_#0000001F] ">
            <img
              src="/temp-images/property1.jpeg"
              alt="image"
              className="h-[182px] w-full"
            />

            <div className="h-[47px] w-full px-3 flex flex-col gap-[3px]">
              <h3 className="flex items-center gap-x-[6px] web-h-3">
                {/* {name} */}
                Devloper Name
              </h3>
              <p className="text-[#717375] web-b-3 -mt-[11px]">
                {/* {location} */}
                Community, City, UAE
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperDetails;
