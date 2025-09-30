"use client";

import Image from "next/image";
import React, { useState } from "react";
import UnitComponent from "../small-components/UnitComponent";
import BuyerComponent from "../small-components/BuyerComponent";
import PurchaseComponent from "../small-components/PurchaseComponent";

enum smallCompo {
  none,
  legal,
  unit,
  buyer,
}

const NetRevenueDetailesBox = ({ fc }: { fc: (value: boolean) => void }) => {
  const [isShow, setisShow] = useState(true);
  const [isActive, setIsActive] = useState<smallCompo>(smallCompo.none);

  const show = () => {
    setisShow(false);
    fc(false);
  };

  const handleChange = (value: smallCompo) => {
    setIsActive(value);
  };

  const handleClose = (value?: smallCompo) => {
    setIsActive(value ?? smallCompo.none);
  };

  return (
    <div
      className="absolute max-h-[650px] xl:max-w-[1024px] z-50 overflow-auto no-scrollbar rounded-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="h-auto bg-white rounded-2xl">
        <div
          className={` max-w-[1064px] w-full h-auto max-h-[768px] rounded-2xl border-1p pb-9 flex-c gap-3 shadow-[0px_0px_18px_0px_#00000014] pt-5 bg-white block  ${
            !isShow && " !hidden"
          }`}
        >
          <button
            onClick={() => show()}
            className="ml-auto cursor-pointer mx-5"
          >
            <img src="/icons/cancel.svg" alt="cancel" />
          </button>

          <div className=" max-w-[1024px] xl:w-[1024px] w-full mx-auto px-[68px] flex-c gap-11 ">
            <div className="w-full max-w-[928px] flex max-lg:flex-wrap gap-4 justify-between items-center">
              <div className="w-fit flex justify-between gap-8">
                <img
                  src="\temp-images\property1.jpeg"
                  alt="image"
                  className="h-[84px] w-[136px] rounded-[3px] "
                />
                <div className="w-[198px] h-[79px] ">
                  <h4 className="web-h-0 text-00 ">Property Name</h4>
                  <h4 className="web-b-3 text-[#717375] ">
                    Community, Emirate, UAE
                  </h4>
                  <h4 className="web-h-3 text-00 ">Unit 1103</h4>
                </div>
              </div>

              <div className="h-[84px] max-w-[416px] w-full flex justify-between ">
                <img
                  src="\temp-images\property1.jpeg"
                  alt="logo"
                  className="h-full w-full max-w-[136px]"
                />
                <img
                  src="\temp-images\property1.jpeg"
                  alt="logo"
                  className="h-full w-full max-w-[136px]"
                />
                <img
                  src="\temp-images\property1.jpeg"
                  alt="logo"
                  className="h-full w-full max-w-[136px]"
                />
              </div>
            </div>

            <div className="w-full h-[580px] overflow-y-auto no-scrollbar flex max-lg:flex-wrap-reverse max-lg:gap-5 gap-5 justify-between">
              {/* // left side */}
              <div className="lg:max-w-[416px] w-full h-full top-0 flex-c gap-11 ">
                {/* // first  */}
                <div className="w-full flex flex-col gap-5 ">
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleChange(smallCompo.legal)}
                      className="w-full flex justify-between items-center"
                    >
                      <h4 className="h-2b text-[#01407E] pt-3">Legal</h4>
                      <img src="/icons/docText.svg" alt="icon" />
                    </button>
                    <div className="border border-[#D8DCE0]"></div>
                  </div>

                  {isActive == smallCompo.legal && (
                    // <div className="absolute top-0 left-0 rounded-lg w-full max-w-[1024px] h-full bg-[#3c3b3b30] z-50">
                      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                        <PurchaseComponent onClose={handleClose} />
                      </div>
                    // </div>
                  )}

                  <div className="w-full flex-c gap-4 ">
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Contract Number</h4>
                      <h4 className="web-h-3 ">PN 1234567890</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Building and Unit Number</h4>
                      <h4 className="web-h-3 ">12456789 - 123456</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Reservation Date</h4>
                      <h4 className="web-h-3 ">12 December 2024</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Purchase Date</h4>
                      <h4 className="web-h-3 ">12 December 2024</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Earliest Resale Dater</h4>
                      <h4 className="web-h-3 ">27 Augest 2025</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                  </div>
                </div>

                {/* // second  */}
                <div className="w-full flex-c gap-5 ">
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleChange(smallCompo.unit)}
                      className="w-full flex justify-between items-center"
                    >
                      <h4 className="h-2b text-[#01407E]">Unit</h4>
                      <img src="/icons/docText.svg" alt="icon" />
                    </button>
                    <div className=" border border-[#D8DCE0]"></div>
                  </div>

                  {isActive == smallCompo.unit && (
                    // <div className="absolute top-0 left-0 rounded-lg w-full max-w-[1024px] h-full bg-[#3c3b3b30] z-50">
                      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                        <UnitComponent onClose={handleClose} />
                      </div>
                    // </div>
                  )}

                  <div className="w-full flex-c gap-4 ">
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Category - Type</h4>
                      <h4 className="web-h-3 ">1 Bed Apt - A</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Unit - Floor</h4>
                      <h4 className="web-h-3 ">1103 - 11</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Reservation Date</h4>
                      <h4 className="web-h-3 ">12 December 2024</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Purchase Date</h4>
                      <h4 className="web-h-3 ">12 December 2024</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Earliest Resale Dater</h4>
                      <h4 className="web-h-3 ">27 Augest 2025</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                  </div>
                </div>
              </div>

              {/* // Right side */}
              <div className="lg:max-w-[416px] w-full h-fit flex-c gap-5">
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleChange(smallCompo.buyer)}
                    className="w-full flex justify-between items-center"
                  >
                    <h4 className="h-2b text-[#01407E] pt-3">Buyer</h4>
                    <img src="/icons/docText.svg" alt="icon" />
                  </button>
                  <div className=" border border-[#D8DCE0]"></div>
                </div>

                {isActive == smallCompo.buyer && (
                //   <div className="absolute top-0 left-0 rounded-lg w-full max-w-[1024px] h-full bg-[#3c3b3b30] z-50">
                    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                      {/* <UnitComponent onClose={handleClose} /> */}
                      <BuyerComponent onClose={handleClose} />
                    </div>
                //   </div>
                )}

                <div className="w-full h-auto gap-5 flex flex-col bg-[#F4F3EF] rounded-lg border-1p-e6 p-9 pt-[60px] justify-between items-center ">
                  <div className="relative z-0 w-[140px] h-[140px] rounded-full overflow-hidden">
                    <Image
                      src={"/temp-images/property1.jpeg"}
                      alt="avatar"
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </div>

                  <div className="h-[65px] w-[143px] flex-c gap-[12px] items-center">
                    <h4 className="web-h-2 text-00">Customer Name</h4>
                    <h4 className="web-b-2 text-[#717375]">City, Country</h4>
                  </div>

                  <div className="w-full max-w-[344px] h-[98px] rounded-lg border-1p p-6 items-center  flex justify-between shadow-[0px_4px_8px_#0000001F] bg-white">
                    <div className="w-[60px] h-[50px] flex flex-col gap-4 items-center">
                      <img src="/icons/message.svg" alt="message" />
                      <h5 className="link-2 text-[#717375]">Message</h5>
                    </div>

                    <div className="h-full border-05p"></div>

                    <div className="w-[60px] h-[50px] flex-c gap-4 items-center">
                      <img src="/icons/callBlue.svg" alt="call" />
                      <h5 className="link-2 text-[#717375]">Call</h5>
                    </div>

                    <div className="h-full border-05p"></div>

                    <div className="w-[60px] h-[50px] flex-c gap-4 items-center">
                      <img src="/icons/emailBlue.svg" alt="Email" />
                      <h5 className="link-2 text-[#717375]">Email</h5>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-5">
                  <div className="flex-c gap-2">
                    <div className="w-full flex justify-between items-center pt-6">
                      <h4 className="h-2b text-[#01407E]">Purchase Document</h4>
                      <img src="/icons/docText.svg" alt="icon" />
                    </div>
                    <div className="border"></div>
                  </div>
                  <div className="w-full flex-c gap-4 ">
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Expression of Interest(EOI)</h4>
                      <h4 className="web-h-3 ">N/A</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Reservation Form</h4>
                      <h4 className="web-h-3 ">13 December 2024</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Sale Purchase Aggrement(SPA)</h4>
                      <h4 className="web-h-3 ">02 December 2025</h4>
                    </div>
                    <div className="w-full border-05p "></div>

                  </div>
                </div>

                <div className="flex flex-col gap-5">
                  <div className="flex-c gap-2">
                    <div className="w-full flex justify-between items-center pt-6">
                      <h4 className="h-2b text-[#01407E]">Property Registration</h4>
                      <img src="/icons/docText.svg" alt="icon" />
                    </div>
                    <div className="border"></div>
                  </div>
                  <div className="w-full flex-c gap-4 ">
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Expression of Interest(EOI)</h4>
                      <h4 className="web-h-3 ">N/A</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Oqood Certificate</h4>
                      <h4 className="web-h-3 ">13 December 2024</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                    <div className="w-full flex justify-between items-center text-0a">
                      <h4 className="web-b-2 ">Title Deed</h4>
                      <h4 className="web-h-3 ">02 December 2025</h4>
                    </div>
                    <div className="w-full border-05p "></div>
                  </div>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetRevenueDetailesBox;
