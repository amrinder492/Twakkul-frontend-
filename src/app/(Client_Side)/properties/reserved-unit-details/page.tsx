"use client";
import SliderDetail from "@/components/DetailsPage/SliderDetail";
import Image from "next/image";
import TimeLine from "./Timeline";
import { useState } from "react";
import UnitComponent from "@/components/Developer/small-components/UnitComponent";
import ReservationDocComponent from "@/components/Developer/small-components/ReservationDocComponent";
import FinencialsComponent from "@/components/Developer/small-components/FinencialsComponent";

const Page = () => {
  const [isUnitActive, setIsUnitActive] = useState(false);
  const [isReservationActive, setIsReservationActive] = useState(false);
  const [isFinencialsActive, setIsFinencialsActive] = useState(false);

  function handleUnitClose() {
    setIsUnitActive(false);
  }

  function handleReservationClose() {
    setIsReservationActive(false);
  }

  function handleFinencialsClose() {
    setIsFinencialsActive(false);
  }

  return (
    <div className="flex flex-col w-full h-auto justify-center items-center">
      {/* slider */}
      <SliderDetail />

      <div className="flex w-[1040px] h-auto py-[48px] gap-[48px] ">
        <div className="flex flex-col w-[1040px] h-auto gap-[32px]">
          <div className="w-[1040px] h-[56px] gap-[32px]">
            <div className="flex w-[1040px] h-[56px] gap-[16px]">
              <Image
                src="/temp-images/dcl.jpeg"
                alt="buildings"
                width="92"
                height="56"
                className="w-[92px] h-[56px] rounded-[3px]"
              />
              <div className="flex flex-col w-[198px] h-[52px]">
                <span className="  font-SeoulNamsan font-normal text-[24px] leading-[28px] tracking-[0.01em] align-bottom">
                  Property Name
                </span>
                <span className="font-SeoulNamsan text-[15px] leading-[24px] text-[#717375]">
                  Community, Emirate, UAE
                </span>
              </div>
            </div>
          </div>

          <div className="flex w-[1040px] h-[1126px] gap-[96px]">
            <div className="flex flex-col w-[472px] h-auto gap-[64px]">
              {/* unit */}
              <div className="flex flex-col w-[472px] h-[273px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[45px] gap-[8px]">
                  <div className="flex justify-between">
                    <span className="font-PenumbraSansStd text-[18px] text-[#01407E]">
                      Unit
                    </span>
                    <img
                      src="/icons/document.svg"
                      alt="document"
                      className="w-[20px] h-[20px] hover:cursor-pointer"
                      onClick={() => setIsUnitActive(!isUnitActive)}
                    />
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="flex flex-col w-[472px] h-[208px] gap-[16px]">
                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Category - Type
                    </span>
                    <div className="flex w-[160px] h-[28px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        1 Bed Apt - A
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Unit - Floor
                    </span>
                    <div className="flex w-[92px] h-[28px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        1103 - 11
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Duplex - Penthouse
                    </span>
                    <div className="flex w-[92px] h-[28px] justify-end">
                      <span className=" font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        No - No
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Maid - Study
                    </span>
                    <div className="flex w-[92px] h-[28px] justify-end">
                      <span className=" font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        No - No
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* reservation details */}
              <div className="flex flex-col w-[472px] h-[173px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[45px] gap-[8px]">
                  <div className="flex justify-between">
                    <span className="font-PenumbraSansStd text-[18px] text-[#01407E]">
                      RESERVATION DETAILS
                    </span>
                    <img
                      src="/icons/document-text.svg"
                      alt="document-text"
                      className="w-[20px] h-[20px] hover:cursor-pointer"
                      onClick={() => setIsReservationActive(true)}
                    />
                  </div>
                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="flex flex-col w-[472px] h-[208px] gap-[16px]">
                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Contact Number
                    </span>
                    <div className="flex w-[160px] h-[28px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        UH 123456789
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Date Reserved
                    </span>
                    <div className="flex w-[92px] h-[28px] justify-end">
                      <span className=" whitespace-nowrap font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        12 Jan 2025
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>
              </div>

              {/* Finencials */}
              <div className="flex flex-col w-[472px] h-auto min-h-[231px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[45px] gap-[8px]">
                  <div className="flex justify-between">
                    <span className="font-PenumbraSansStd text-[18px] text-[#01407E]">
                      FINENCIALS
                    </span>
                    <img
                      src="/icons/document.svg"
                      alt="document"
                      className="w-[20px] h-[20px] hover:cursor-pointer"
                      onClick={() => setIsFinencialsActive(true)}
                    />
                  </div>
                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="flex flex-col w-[472px] h-[208px] gap-[16px]">
                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Unit Price
                    </span>
                    <div className="flex w-[160px] h-[28px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        AED 23,456,789
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Reservation Fee (4%)
                    </span>
                    <div className="flex w-[160px] h-[28px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        AED 123,456
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Date Received
                    </span>
                    <div className="flex w-[160px] h-[28px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        16 Jan 2025
                      </span>
                    </div>
                  </div>
                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>
              </div>

              {/* Timeline */}
              <TimeLine />
            </div>

            <div className="w-[472px] h-[541px] gap-[20px]">
              <div className="flex flex-col w-[472px] h-[49px] gap-[8px]">
                <div className="flex justify-between">
                  <span className="font-PenumbraSansStd text-[18px] text-[#01407E]">
                    BUYER
                  </span>
                  <img src="/icons/document.svg" alt="document" />
                </div>

                <div className="w-[472px] border border-[#D8DCE0]"></div>
              </div>

              <div className="flex flex-col items-center justify-between w-[472px] h-[472px] rounded-[8px] pt-[60px] pb-[36px] px-[36px] border border-[#E6E6E6]  bg-[#F4F3EF]">
                <img
                  src="/temp-images/dcl.jpeg"
                  alt="map"
                  className="w-[140px] h-[140px] rounded-full"
                />
                <div className="flex flex-col w-[143px] h-[65px] gap-[10px]">
                  <span className=" font-SeoulNamsan font-normal text-[19px] leading-[28px] tracking-[3%] text-center align-bottom">
                    Customer Name
                  </span>
                  <span className=" font-SeoulNamsan font-normal text-[17px] leading-[27px] text-center align-bottom text-[#717375]">
                    New York, USA
                  </span>
                </div>

                <div className="flex justify-between w-[400px] h-[98px] rounded-[8px] border border-[#D8DCE0] bg-white py-[24px] px-[36px]">
                  <div className="flex flex-col items-center  gap-[16px] w-[60px] h-[50px]">
                    <img
                      src="/icons/send.svg"
                      alt="send"
                      className="h-[24px] w-[24px]"
                    />
                    <span className="font-PenumbraSansStd font-normal text-[13px] leading-[21px] text-center align-bottom text-[#717375]">
                      MESSAGE
                    </span>
                  </div>

                  <div className="h-[48px] border border-[#D8DCE0]"></div>

                  <div className="flex flex-col items-center  gap-[16px] w-[60px] h-[50px]">
                    <img
                      src="/icons/call.svg"
                      alt="call"
                      className="h-[24px] w-[24px]"
                    />
                    <span className="font-PenumbraSansStd font-normal text-[13px] leading-[21px] text-center align-bottom text-[#717375]">
                      CALL
                    </span>
                  </div>

                  <div className="h-[48px] border border-[#D8DCE0]"></div>

                  <div className="flex flex-col items-center  gap-[16px] w-[60px] h-[50px]">
                    <img
                      src="/icons/email.svg"
                      alt="email"
                      className="h-[24px] w-[24px]"
                    />
                    <span className="font-PenumbraSansStd font-normal text-[13px] leading-[21px] text-center align-bottom text-[#717375]">
                      EMAIL
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* small unit component */}
      {isUnitActive ? (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => handleUnitClose()} //to close pop up when click outside it
        >
          <UnitComponent onClose={handleUnitClose} />
        </div>
      ) : (
        <></>
      )}

      {/* reservation Component */}
      {isReservationActive ? (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => handleReservationClose()} //to close pop up when click outside it
        >
          <ReservationDocComponent onClose={handleReservationClose} />
        </div>
      ) : (
        <></>
      )}

      {/* finencials Component */}
      {isFinencialsActive ? (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => handleFinencialsClose()} //to close pop up when click outside it
        >
          <FinencialsComponent onClose={handleFinencialsClose} />
        </div>
      ) : (
        <></>
      )}
    </div>
  );
};

export default Page;
