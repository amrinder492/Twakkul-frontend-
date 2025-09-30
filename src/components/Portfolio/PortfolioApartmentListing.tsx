"use client";
import { useEffect } from "react";
import Image from "next/image";
// import { useRouter } from "next/navigation";
import React, { useState } from "react";

enum showList {
  None = "None",
  PropertyDocuments = "Property Documents",
  PurchaseTimeline = "Purchase Timeline",
  ConstructionProgress = "Construction Progress",
  ConstructionUpdate = "Construction Update",
}
const PortfolioApartmentListing = () => {
  // const router = useRouter()
  const [show, setShow] = useState<showList>(showList.None);

  // to prevent scrolling when pop up is open
  useEffect(() => {
    if (show !== showList.None) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [show]);


  return (
    <div className="px-9 py-[72px] w-full ">
      <div className=" w-full mx-auto shadow-[0px_0px_18px_0px_#00000014] border-1p border-[#E6E6E6] overflow-hidden rounded-[16px] flex h-full">
        {/* // left side   */}
        <div className=" w-full max-h-[640px] flex-[0.3] overflow-hidden  py-7 px-8 flex flex-col gap-4 bg-[#F4F3EF] pb-12 ">
          {/* //    Your Property   */}
          <div className={`h-11  w-full pt-4 flex flex-col gap-2`}>
            <span className="font-PenumbraSansStd h-2b text-[#AD0505] h-[21px]">
              Your Property
            </span>
            <div className="border border-[#D8DCE0]"></div>
          </div>
          <div className="flex flex-col gap-4">
            <button className="min-h-[27px] h-full  w-full flex item-center justify-between gap-1 text-left">
              <div className="h-full w-[137px] text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                Unit Number
              </div>

              <div className="web-h-3">2203</div>
            </button>

            <div className="border-05p"></div>
            <button className="h-[27px]  w-full flex item-center justify-between gap-1 text-left">
              <div className="h-full w-[137px] text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                Unit Size
              </div>

              <div className=" web-h-3  ">1,350 SQF</div>
            </button>

            <div className="border-05p"></div>
            <button className="h-[27px]  w-full flex item-center justify-between gap-1 text-left">
              <div className="h-full w-[137px] text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                Purchased
              </div>

              <div className="web-h-3 ">13 Aug 24</div>
            </button>

            <div className="border-05p"></div>
            <button className="h-[27px]  w-full flex item-center justify-between gap-1 text-left">
              <div className="h-full w-[137px]  text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                Price
              </div>
              <div className="h-full flex items-center gap-[6px] web-b-2 hori-c">
                <div className="h-full w-[30px]  text-[#0A0A0A]  ">AED</div>
                <div className="h-full text-[#000000] ">28,456,000</div>
              </div>
            </button>

            <div className="border-05p"></div>
            <button className="h-[27px]  w-full flex item-center justify-between gap-1 text-left">
              <div className="h-full w-fit text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                Status
              </div>

              <div className=" web-h-3">Under Construction</div>
            </button>

            <div className="border-05p"></div>

            <button className="h-[27px] w-full flex item-center justify-between gap-1 text-left">
              <div className="h-full w-[137px] text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                Completion
              </div>

              <div className=" web-h-3 ">Q4 2027</div>
            </button>
            <div className="border-05p"></div>
          </div>

          {/* //   Property Documents   */}
          <button
            onClick={() => {
              setShow(showList.PropertyDocuments);
            }}
            className={`h-[27px] w-full flex item-center justify-between gap-3 text-[#0A0A0A]`}
          >
            <div className="h-full w-full web-h-2 text-left ">
              Property Documents
            </div>
            <div className="h-full w-[40px] flex justify-end items-center gap-[6px]">
              <img
                src="/icons/rightArrowGrey.svg"
                alt="rightArrowGrey"
                className="h-3 w-[7px] mt-[2px]"
              />
            </div>
          </button>

          <div className="border-05p "></div>

          {/* //   Purchase Timeline   */}
          <button
            onClick={() => {
              setShow(showList.PurchaseTimeline);
            }}
            className={`h-[27px]  w-full flex item-center justify-between gap-3 text-[#0A0A0A]`}
          >
            <div className="h-full w-full web-h-2 text-left ">
              Purchase Timeline
            </div>

            <img
              src="/icons/rightArrowGrey.svg"
              alt="rightArrowGrey"
              className="h-3 w-[7px] mt-1"
            />
          </button>

          <div className="border-05p"></div>

          {/* //   Construction Progress   */}
          <button
            onClick={() => {
              setShow(showList.ConstructionProgress);
            }}
            className="h-[27px] w-full flex item-center justify-between gap-3"
          >
            <div className={`h-full w-full web-h-2 text-[#0A0A0A] text-left`}>
              Construction Progress
            </div>

            <img
              src="/icons/rightArrowGrey.svg"
              alt="rightArrowGrey"
              className="h-3 w-[7px] mt-1"
            />
          </button>

          <div className="border-05p"></div>

          <div className="h-[27px] max-w-[276px] w-full flex item-center justify-between gap-3"></div>
        </div>

        {/* // Right Side   */}
        <div className=" h-full w-full flex-[0.7] py-11 px-9 flex gap-6">
          {/* //  Your Property   */}
          <div className=" w-full max-h-[552px] h-full flex flex-col justify-between gap-2 xl:gap-6 pb-9">
            <div className="relative max-xl:h-[250px] lg:min-h-[427px] h-full w-full mx-auto">
              <Image
                src="/temp-images/property1.jpeg"
                alt="property"
                fill={true}
                style={{ objectFit: "contain" }}
              />
            </div>

            <div className="min-h-[101px] h-full w-full flex flex-col gap-2">
              <div className="h-6 w-fit text-[#0A0A0A] web-h-5">Disclaimer</div>
              <div className="h-fit w-fit web-b-3 text-[#717375]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco
                laboris.Lorem ipsum dolor sit amet.
              </div>
            </div>
          </div>
          {/* //  Your Property   */}
          <div className="w-[208px] h- [509px] flex flex-col gap-6 h-full ">
            <div className="w-full min-w-[163px] h-[14px]">
              <h3 className="web-h-2 text-[#0A0A0A] whitespace-nowrap">
                2 Bed Apartment B
              </h3>
            </div>

            <div className="w-full h-[300px] flex flex-col gap-3">
              <div className="w-full h-[27px] flex gap-3 items-center">
                <img
                  src="\icons-svg\SVG-General\Area_Size.svg"
                  alt="icons"
                  className="h-5 w-5 "
                />
                <h3 className="text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                  725 SQF
                </h3>
              </div>

              <div className="w-full h-[27px] flex gap-3 items-center">
                <img
                  src="\icons-svg\SVG-Amenities-and-Features\Balcony.svg"
                  alt="icons"
                  className="h-5 w-5 "
                />
                <h3 className="text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                  Balcony
                </h3>
              </div>
              <div className="w-full h-[27px] flex gap-3 items-center">
                <img
                  src="\icons-svg\SVG-Amenities-and-Features\Sea_View.svg"
                  alt="icons"
                  className="h-5 w-5 "
                />
                <h3 className="text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                  Sea View
                </h3>
              </div>
              <div className="w-full h-[27px] flex gap-3 items-center">
                <img
                  src="\icons-svg\SVG-Amenities-and-Features\Bed.svg"
                  alt="icons"
                  className="h-5 w-5"
                />
                <h3 className="text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                  1 bedroom
                </h3>
              </div>
              <div className="w-full h-[27px] flex gap-3 items-center">
                <img
                  src="\icons-svg\SVG-Amenities-and-Features\Bath.svg"
                  alt="icons"
                  className="h-5 w-5 "
                />
                <h3 className="text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                  1.5 Bathrooms
                </h3>
              </div>
              <div className="w-full h-[27px] flex gap-3 items-center">
                <img
                  src="\icons-svg\SVG-Amenities-and-Features\Car_parking.svg"
                  alt="icons"
                  className="h-5 w-5 "
                />
                <h3 className="text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                  1 Parking
                </h3>
              </div>
              <div className="w-full h-[27px] flex gap-3 items-center">
                <img
                  src="\icons-svg\SVG-Amenities-and-Features\Appliances.svg"
                  alt="icons"
                  className="h-5 w-5 "
                />
                <h3 className="text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                  Appliances
                </h3>
              </div>
              <div className="w-full h-[27px] flex gap-3 items-center">
                <img
                  src="\icons-svg\SVG-Amenities-and-Features\Airconditioning.svg"
                  alt="icons"
                  className="h-5 w-5 "
                />
                <h3 className="text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                  Air Conditioning
                </h3>
              </div>
            </div>
          </div>

          {/* //  Property Documents   */}
          {show !== showList.None && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
              <div
                id="mainShow"
                className="w-full max-w-[1064px] min-h-[660px] h-fit flex flex-col gap-6 rounded-[16px] bg-white z-[50] overflow-hidden  my-auto"
              >
                <div className="w-full h-[72px] bg-g2 relative">
                  <div className="max-w-[100%] w-full h-[72px] bg-lines">
                    <h3 className="text-[#FFE6E6] h-2b font-PenumbraSansStd pt-[38px] pb-3 pl-9">
                      {show}
                    </h3>
                  </div>
                  <img
                    src="/icons/cancelWhite.svg"
                    alt="cancel"
                    className="absolute top-3 right-3 h-4 w-[18px] z-50 hover:cursor-pointer"
                    onClick={() => setShow(showList.None)}
                  />
                </div>

                {/* // Start Container */}
                <div className="relative w-full h-[375px]  px-9 flex-c gap-6 bg-white pb-20">
                  {/* // Heading */}
                  <div className="flex items-center gap-4 max-h-14 h-full max-w-[306px] w-full">
                    <div className="relative h-14 max-w-[92px] w-full rounded-[3px] ">
                      <Image
                        src="/temp-images/property1.jpeg"
                        alt="Property"
                        layout="fill"
                        objectFit="object-fit"
                        className=" object-cover"
                      />
                    </div>

                    <div className="w-[198px] max-h-14 h-full pt-2">
                      <h2 className="font-SeoulNamsan web-h-0 text-black">
                        Property Name
                      </h2>
                      <p className="text-[15px] max-md:text-[14px] text-[#717375]">
                        Community, Emirate, UAE
                      </p>
                    </div>
                  </div>

                  {/* // Property Documents */}
                  {show == showList.PropertyDocuments && (
                    <div className="h-full w-full flex-c gap-4">
                      <div className="border-05p w-full"></div>

                      <div className="w-full h-[27px] flex justify-between gap-11 text-[17px]  max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <h3 className="">Document</h3>
                        <div className="flex gap-11 ">
                          <h4 className="whitespace-nowrap">23 Mar 2023</h4>
                          <button>
                            <img src="/icons/eye.svg" alt="eye" />
                          </button>
                          <button>
                            <img src="/icons/download.svg" alt="download" />
                          </button>
                        </div>
                      </div>

                      <div className="border-05p w-full"></div>

                      <div className="w-full h-[27px] flex justify-between gap-11 text-[17px]  max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <h3 className="">Document</h3>
                        <div className="flex gap-11 ">
                          <h4>23 Mar 2023</h4>
                          <button>
                            <img src="/icons/eye.svg" alt="eye" />
                          </button>
                          <button>
                            <img src="/icons/download.svg" alt="download" />
                          </button>
                        </div>
                      </div>

                      <div className="border-05p w-full"></div>

                      <div className="w-full h-[27px] flex justify-between gap-11 text-[17px]  max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <h3 className="">Document</h3>
                        <div className="flex gap-11 ">
                          <h4>23 Mar 2023</h4>
                          <button>
                            <img src="/icons/eye.svg" alt="eye" />
                          </button>
                          <button>
                            <img src="/icons/download.svg" alt="download" />
                          </button>
                        </div>
                      </div>

                      <div className="border-05p w-full"></div>

                      <div className="w-full h-[27px] flex justify-between gap-11 text-[17px]  max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <h3 className="">Document</h3>
                        <div className="flex gap-11 ">
                          <h4>23 Mar 2023</h4>
                          <button>
                            <img src="/icons/eye.svg" alt="eye" />
                          </button>
                          <button>
                            <img src="/icons/download.svg" alt="download" />
                          </button>
                        </div>
                      </div>

                      <div className="border-05p w-full"></div>

                      <div className="w-full h-[27px] flex justify-between gap-11 text-[17px]  max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <h3 className="">Document</h3>
                        <div className="flex gap-11 ">
                          <h4>23 Mar 2023</h4>
                          <button>
                            <img src="/icons/eye.svg" alt="eye" />
                          </button>
                          <button>
                            <img src="/icons/download.svg" alt="download" />
                          </button>
                        </div>
                      </div>

                      <div className="border-05p w-full"></div>
                    </div>
                  )}

                  {/* //  Construction Progress   */}
                  {show == showList.ConstructionProgress && (
                    <div className="h-dvh w-full flex-c gap-4">
                      <div className="border-05p w-full"></div>
                      <div className="w-full min-h-[27px] flex max-[450px]:flex-wrap justify-between gap -11 text-[17px] max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <div className="flex gap-8 w-full">
                          <h4 className="w-fit min-w-24">31 Dec 2024</h4>
                          <button
                            onClick={() => {
                              setShow(showList.ConstructionUpdate);
                            }}
                            className="max-w-[720px] w-full text-left"
                          >
                            Construction Update
                          </button>
                        </div>
                        <div className="flex gap-5 sm:gap-14 max-[500px]:ml-auto ">
                          <button
                            onClick={() => {
                              setShow(showList.ConstructionUpdate);
                            }}
                            className="h-full w-full"
                          >
                            <img
                              src="/icons/eye.svg"
                              alt="eye"
                              className="h-6 w-6"
                            />
                          </button>
                          <button className="h-full w-full">
                            <img
                              src="/icons/download.svg"
                              alt="download"
                              className="h-5 w-5"
                            />
                          </button>
                        </div>
                      </div>
                      <div className="border-05p w-full"></div>
                      <div className="w-full min-h-[27px] flex max-[450px]:flex-wrap justify-between gap -11 text-[17px] max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <div className="flex gap-8 w-full">
                          <h4 className="w-fit min-w-24">31 Dec 2024</h4>
                          <button
                            onClick={() => {
                              setShow(showList.ConstructionUpdate);
                            }}
                            className="max-w-[720px] w-full text-left"
                          >
                            Construction Update
                          </button>
                        </div>
                        <div className="flex gap-5 sm:gap-14 max-[500px]:ml-auto ">
                          <button className="h-full w-full">
                            <img
                              src="/icons/eye.svg"
                              alt="eye"
                              className="h-6 w-6"
                            />
                          </button>
                          <button className="h-full w-full">
                            <img
                              src="/icons/download.svg"
                              alt="download"
                              className="h-5 w-5"
                            />
                          </button>
                        </div>
                      </div>
                      <div className="border-05p w-full"></div>
                    </div>
                  )}

                  {/* //  Construction Update   */}
                  {show == showList.ConstructionUpdate && (
                    <>
                      <span className="absolute right-10 web-h-2 top-8">31 December 2024</span>
                      <div className="h-dvh w-full flex-c gap-4">
                        <div className="w-full h-fit flex gap-3">
                          <div className="max-w-[556px] w-full h-[344px] relative">
                            <Image
                              src="/temp-images/property1.jpeg"
                              alt=""
                              fill
                              style={{ objectFit: "contain" }}
                            />
                          </div>
                          <h3 className="w-fit min-w-24 h-fit max-w-[412px] my-auto mx-5">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit, sed do eiusmod tempor incididunt ut labore et.
                          </h3>
                        </div>
                      </div>
                    </>
                  )}

                  {/* //   Purchase Timeline   */}
                  {show == showList.PurchaseTimeline && (
                    <div className="min-h-[480px] h-dvh w-full flex-c overflow-auto no-scrollbar">
                      {/* <div className="border-05p w-full"></div> */}

                      <div className="w-full h-[80px] flex gap-11 text-[17px]  max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <div className="h-full w-[1px] bg-[#6A0303] ml-9 relative ">
                          <div className="w-4 h-4 bg-[#AD0505] border-1p border-[#6A0303] rounded-full -ml-2 top-[35%] absolute"></div>
                        </div>

                        <div className="w-full h-fit my-[19px] relative">
                          <div className="flex justify-between w-full ">
                            <div className="h-fit w-full my-auto">
                              <h3 className="web-b-2 text-[#0A0A0A]">
                                Event Description
                              </h3>
                              <h3 className="web-b-3 text-[#717375]">
                                Date of Event
                              </h3>
                            </div>

                            <img
                              src="/icons/tick.svg"
                              alt="tick"
                              className="h-6 w-6 my-auto"
                            />
                          </div>
                          <div className="border-05p -mb- 5 absolute w-full -bottom-[18px]"></div>
                        </div>
                      </div>

                      {/* <div className="border-05p w-full"></div> */}

                      <div className="w-full h-[80px] flex gap-11 text-[17px]  max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <div className="h-full w-[1px] bg-[#6A0303] ml-9 relative ">
                          <div className="w-4 h-4 bg-[#AD0505] border-1p border-[#6A0303] rounded-full -ml-2 top-[35%] absolute"></div>
                        </div>

                        <div className="w-full h-fit my-[19px] relative">
                          <div className="flex justify-between w-full ">
                            <div className="h-fit w-full my-auto">
                              <h3 className="web-b-2 text-[#0A0A0A]">
                                Event Description
                              </h3>
                              <h3 className="web-b-3 text-[#717375]">
                                Date of Event
                              </h3>
                            </div>

                            <img
                              src="/icons/tick.svg"
                              alt="tick"
                              className="h-6 w-6 my-auto"
                            />
                          </div>
                          <div className="border-05p -mb- 5 absolute w-full -bottom-[18px]"></div>
                        </div>
                      </div>

                      {/* <div className="border-05p w-full"></div> */}

                      <div className="w-full h-[80px] flex gap-11 text-[17px]  max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <div className="h-full w-[1px] bg-[#6A0303] ml-9 relative ">
                          <div className="w-4 h-4 bg-[#AD0505] border-1p border-[#6A0303] rounded-full -ml-2 top-[35%] absolute"></div>
                        </div>

                        <div className="w-full h-fit my-[19px] relative">
                          <div className="flex justify-between w-full ">
                            <div className="h-fit w-full my-auto">
                              <h3 className="web-b-2 text-[#0A0A0A]">
                                Event Description
                              </h3>
                              <h3 className="web-b-3 text-[#717375]">
                                Date of Event
                              </h3>
                            </div>

                            <img
                              src="/icons/tick.svg"
                              alt="tick"
                              className="h-6 w-6 my-auto"
                            />
                          </div>
                          <div className="border-05p -mb- 5 absolute w-full -bottom-[18px]"></div>
                        </div>
                      </div>
                      <div className="w-full h-[80px] flex gap-11 text-[17px]  max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <div className="h-full w-[1px] bg-[#6A0303] ml-9 relative ">
                          <div className="w-4 h-4 bg-[#AD0505] border-1p border-[#6A0303] rounded-full -ml-2 top-[35%] absolute"></div>
                        </div>

                        <div className="w-full h-fit my-[19px] relative">
                          <div className="flex justify-between w-full ">
                            <div className="h-fit w-full my-auto">
                              <h3 className="web-b-2 text-[#0A0A0A]">
                                Event Description
                              </h3>
                              <h3 className="web-b-3 text-[#717375]">
                                Date of Event
                              </h3>
                            </div>

                            <img
                              src="/icons/tick.svg"
                              alt="tick"
                              className="h-6 w-6 my-auto"
                            />
                          </div>
                          <div className="border-05p -mb- 5 absolute w-full -bottom-[18px]"></div>
                        </div>
                      </div>
                      <div className="w-full h-[80px] flex gap-11 text-[17px]  max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <div className="h-full w-[1px] bg-[#6A0303] ml-9 relative ">
                          <div className="w-4 h-4 bg-[#AD0505] border-1p border-[#6A0303] rounded-full -ml-2 top-[35%] absolute"></div>
                        </div>

                        <div className="w-full h-fit my-[19px] relative">
                          <div className="flex justify-between w-full ">
                            <div className="h-fit w-full my-auto">
                              <h3 className="web-b-2 text-[#0A0A0A]">
                                Event Description
                              </h3>
                              <h3 className="web-b-3 text-[#717375]">
                                Date of Event
                              </h3>
                            </div>

                            <img
                              src="/icons/tick.svg"
                              alt="tick"
                              className="h-6 w-6 my-auto"
                            />
                          </div>
                          <div className="border-05p -mb- 5 absolute w-full -bottom-[18px]"></div>
                        </div>
                      </div>
                      <div className="w-full h-[80px] flex gap-11 text-[17px]  max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <div className="h-full w-[1px] bg-[#6A0303] ml-9 relative ">
                          <div className="w-4 h-4 bg-[#AD0505] border-1p border-[#6A0303] rounded-full -ml-2 top-[35%] absolute"></div>
                        </div>

                        <div className="w-full h-fit my-[19px] relative">
                          <div className="flex justify-between w-full ">
                            <div className="h-fit w-full my-auto">
                              <h3 className="web-b-2 text-[#0A0A0A]">
                                Event Description
                              </h3>
                              <h3 className="web-b-3 text-[#717375]">
                                Date of Event
                              </h3>
                            </div>

                            <img
                              src="/icons/tick.svg"
                              alt="tick"
                              className="h-6 w-6 my-auto"
                            />
                          </div>
                          <div className="border-05p -mb- 5 absolute w-full -bottom-[18px]"></div>
                        </div>
                      </div>
                      <div className="w-full h-[80px] flex gap-11 text-[17px]  max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <div className="h-full w-[1px] bg-[#6A0303] ml-9 relative ">
                          <div className="w-4 h-4 bg-[#AD0505] border-1p border-[#6A0303] rounded-full -ml-2 top-[35%] absolute"></div>
                        </div>

                        <div className="w-full h-fit my-[19px] relative">
                          <div className="flex justify-between w-full ">
                            <div className="h-fit w-full my-auto">
                              <h3 className="web-b-2 text-[#0A0A0A]">
                                Event Description
                              </h3>
                              <h3 className="web-b-3 text-[#717375]">
                                Date of Event
                              </h3>
                            </div>

                            <img
                              src="/icons/tick.svg"
                              alt="tick"
                              className="h-6 w-6 my-auto"
                            />
                          </div>
                          <div className="border-05p -mb- 5 absolute w-full -bottom-[18px]"></div>
                        </div>
                      </div>
                      <div className="w-full h-[80px] flex gap-11 text-[17px]  max-md:text-[15px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                        <div className="h-full w-[1px] bg-[#6A0303] ml-9 relative ">
                          <div className="w-4 h-4 bg-[#AD0505] border-1p border-[#6A0303] rounded-full -ml-2 top-[35%] absolute"></div>
                        </div>

                        <div className="w-full h-fit my-[19px] relative">
                          <div className="flex justify-between w-full ">
                            <div className="h-fit w-full my-auto">
                              <h3 className="web-b-2 text-[#0A0A0A]">
                                Event Description
                              </h3>
                              <h3 className="web-b-3 text-[#717375]">
                                Date of Event
                              </h3>
                            </div>

                            <img
                              src="/icons/tick.svg"
                              alt="tick"
                              className="h-6 w-6 my-auto"
                            />
                          </div>
                          <div className="border-05p -mb- 5 absolute w-full -bottom-[18px]"></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PortfolioApartmentListing;
