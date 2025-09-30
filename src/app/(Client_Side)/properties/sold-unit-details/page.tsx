"use client";
import SliderDetail from "@/components/DetailsPage/SliderDetail";
import Image from "next/image";
import TimeLine from "./Timeline-2";
import { useState } from "react";
import UnitComponent from "@/components/Developer/small-components/UnitComponent";
import ReservationDocComponent from "@/components/Developer/small-components/ReservationDocComponent";
import FinencialsComponent from "@/components/Developer/small-components/FinencialsComponent";
import BuyerComponent from "@/components/Developer/small-components/BuyerComponent";
import PurchaseComponent from "@/components/Developer/small-components/PurchaseComponent";
import PaymentPlanComponent from "@/components/Developer/small-components/PaymentPlanComponent";
import PropertyRegistration from "@/components/Developer/small-components/PropertyRegistration";

const Page = () => {
  const [isUnitActive, setIsUnitActive] = useState(false);
  const [isReservationActive, setIsReservationActive] = useState(false);
  const [isFinencialsActive, setIsFinencialsActive] = useState(false);
  const [isBuyerCompActive, setIsBuyerCompActive] = useState(false);
  const [isPurshaseDocActive, setIsPurshaseDocActive] = useState(false);
  const [isPaymentPlanActive, setIsPaymentPlanActive] = useState(false);
  const [isPropertyActive, setIsPropertyActive] = useState(false);

  function handleUnitClose() {
    setIsUnitActive(false);
  }

  function handleReservationClose() {
    setIsReservationActive(false);
  }

  function handleFinencialsClose() {
    setIsFinencialsActive(false);
  }

  function handleBuyerClose() {
    setIsBuyerCompActive(false);
  }

  function handlePurchaseClose() {
    setIsPurshaseDocActive(false);
  }

  function handlePaymentPlanClose() {
    setIsPaymentPlanActive(false);
  }

  function handlePropertyClose() {
    setIsPropertyActive(false);
  }

  return (
    <div className="flex flex-col w-full h-auto justify-center items-center">
      {/* small unit component */}
      {isUnitActive && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => handleUnitClose()} //to close pop up when click outside it
        >
          <UnitComponent onClose={handleUnitClose} />
        </div>
      )}
      {/* reservation Component */}
      {isReservationActive && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => handleReservationClose()} //to close pop up when click outside it
        >
          <ReservationDocComponent onClose={handleReservationClose} />
        </div>
      )}
      {/* finencials Component */}
      {isFinencialsActive && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => handleFinencialsClose()} //to close pop up when click outside it
        >
          <FinencialsComponent onClose={handleFinencialsClose} />
        </div>
      )}
      {/* buyer component */}
      {isBuyerCompActive && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => handleBuyerClose()} //to close pop up when click outside it
        >
          <BuyerComponent onClose={handleBuyerClose} />
        </div>
      )}
      {/* purchase document */}
      {isPurshaseDocActive && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => handlePurchaseClose()} //to close pop up when click outside it
        >
          <PurchaseComponent onClose={handlePurchaseClose} />
        </div>
      )}
      {/* payment plan document */}
      {isPaymentPlanActive && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => handlePaymentPlanClose()} //to close pop up when click outside it
        >
          <PaymentPlanComponent onClose={handlePaymentPlanClose} />
        </div>
      )}
      {/* property registration document */}
      {isPropertyActive && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => handlePropertyClose()} //to close pop up when click outside it
        >
          <PropertyRegistration onClose={handlePropertyClose} />
        </div>
      )}
      {/* slider */}
      <div className="w-full overflow-hidden">
        <SliderDetail />
      </div>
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
                <span className="font-SeoulNamsan font-normal text-[24px] leading-[28px] tracking-[0.01em] align-bottom">
                  Property Name
                </span>
                <span className="font-SeoulNamsan text-[15px] leading-[24px] text-[#717375]">
                  Community, Emirate, UAE
                </span>
              </div>
            </div>
          </div>

          <div className="flex w-[1040px] h-auto min-h-[1126px] gap-[96px]">
            <div className="flex flex-col w-[472px] h-auto gap-[64px]">
              {/* legal */}
              <div className="flex flex-col w-[472px] h-[353px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[49px] gap-[8px]">
                  <div
                    className="flex justify-between hover:cursor-pointer"
                    onClick={() => setIsUnitActive(true)}
                  >
                    <span className="font-PenumbraSansStd text-[18px] text-[#01407E]">
                      LEGAL
                    </span>
                    <img
                      src="/icons/document.svg"
                      alt="document"
                      className="w-[20px] h-[20px] hover:cursor-pointer"
                    />
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="flex flex-col w-[472px] h-[284px] gap-[16px]">
                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-light font-seoul-namsan text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Contract Number
                    </span>
                    <div className="flex w-[160px] h-[28px] justify-end">
                      <span className="font-SeoulNamsan font-semibold text-[17px] text-[#0A0A0A] leading-[27px]">
                        PN 1234567890
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-light text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Building and Unit Number
                    </span>
                    <div className="flex w-[160px] h-[28px] justify-end">
                      <span className="font-seoul-namsan font-semibold text-[17px] leading-[27px]">
                        12456789 - 123456
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-light text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Reservation Date
                    </span>
                    <div className="flex w-[160px] h-[28px] justify-end">
                      <span className=" font-seoul-namsan font-semibold text-[17px] leading-[27px]">
                        12 December 2024
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-light text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Purchase Date
                    </span>
                    <div className="flex w-[160px] h-[28px] justify-end">
                      <span className=" font-seoul-namsan font-semibold text-[17px] leading-[27px]">
                        12 December 2024
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-light text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Earliest Resale Date
                    </span>
                    <div className="flex w-[160px] h-[28px] justify-end">
                      <span className=" font-seoul-namsan font-semibold text-[17px] leading-[27px]">
                        27 Augest 2025
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* unit */}
              <div className="flex flex-col w-[472px] h-[353px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[45px] gap-[8px]">
                  <div
                    className="flex justify-between hover:cursor-pointer"
                    onClick={() => setIsUnitActive(true)}
                  >
                    <span className="font-PenumbraSansStd text-[18px] text-[#01407E]">
                      Unit
                    </span>
                    <img
                      src="/icons/document.svg"
                      alt="document"
                      className="w-[20px] h-[20px] hover:cursor-pointer"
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
                      <span className="font-seoul-namsan font-semibold text-[17px] leading-[27px]">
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
                      <span className="font-seoul-namsan font-semibold text-[17px] leading-[27px]">
                        1103 - 11
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Size
                    </span>
                    <div className="flex w-[92px] h-[28px] justify-end">
                      <span className="font-seoul-namsan font-semibold text-[17px] leading-[27px]">
                        4650 SQF
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Duplex - Penthouse
                    </span>
                    <div className="flex w-[92px] h-[28px] justify-end">
                      <span className=" font-seoul-namsan font-semibold text-[17px] leading-[27px]">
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
                      <span className=" font-seoul-namsan font-semibold text-[17px] leading-[27px]">
                        No - No
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* payment plan */}
              <div className="flex flex-col w-[472px] h-[410px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[49px] gap-[8px]">
                  <div
                    className="flex justify-between hover: cursor-pointer"
                    onClick={() => setIsPaymentPlanActive(true)}
                  >
                    <span className="font-PenumbraSansStd text-[18px] text-[#01407E]">
                      Payment Plan
                    </span>
                    <img
                      src="/icons/document.svg"
                      alt="document"
                      className="w-[20px] h-[20px] hover:cursor-pointer"
                    />
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="flex flex-col w-[472px] h-[341px] gap-[16px]">
                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Payment Plan Option
                    </span>
                    <div className="flex w-[160px] h-[28px] justify-end">
                      <span className="font-seoul-namsan font-semibold text-[17px] leading-[27px]">
                        10/60/30
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Deposit Amount (10%)
                    </span>
                    <div className="flex w-[92px] h-[28px] gap-[12px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        AED
                      </span>
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        1,298,500
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Pay During Construction
                    </span>
                    <div className="flex w-[92px] h-[28px] gap-[12px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        AED
                      </span>
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        9,634,560
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Number of Payments
                    </span>
                    <div className="flex w-[92px] h-[28px] justify-end">
                      <span className=" font-seoul-namsan font-semibold text-[17px] leading-[27px]">
                        6
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Pay Post Handover
                    </span>
                    <div className="flex w-[92px] h-[28px] gap-[12px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        AED
                      </span>
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        3,123,560
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Number of Payments
                    </span>
                    <div className="flex w-[92px] h-[28px] justify-end">
                      <span className=" font-seoul-namsan font-semibold text-[17px] leading-[27px]">
                        3
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>
              </div>

              {/* finencials */}
              <div className="flex flex-col w-[472px] h-[466px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[49px] gap-[8px]">
                  <div
                    className="w-[472px] h-[25px] flex justify-between hover:cursor-pointer"
                    onClick={() => setIsFinencialsActive(true)}
                  >
                    <span className="font-PenumbraSansStd text-[18px] text-[#01407E]">
                      Finencials
                    </span>
                    <img
                      src="/icons/document.svg"
                      alt="document"
                      className="w-[20px] h-[20px] hover:cursor-pointer"
                    />
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="flex flex-col w-[472px] h-[397px] gap-[16px]">
                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Unit Price
                    </span>
                    <div className="flex w-[92px] h-[28px] gap-[12px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        AED
                      </span>
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        12,985,000
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Reservation Fee (4%)
                    </span>
                    <div className="flex w-[92px] h-[28px] gap-[12px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        AED
                      </span>
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        51,940
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Deposit Amount (10%)
                    </span>
                    <div className="flex w-[92px] h-[28px] gap-[12px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        AED
                      </span>
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        1,298,500
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Payment Plan Payments
                    </span>
                    <div className="flex w-[92px] h-[28px] gap-[12px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        AED
                      </span>
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        18,298,500
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Total Paid To Date
                    </span>
                    <div className="flex w-[92px] h-[28px] gap-[12px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        AED
                      </span>
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        2,123,456
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Outstanding Payment
                    </span>
                    <div className="flex w-[92px] h-[28px] gap-[12px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        AED
                      </span>
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        9,634,560
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Overdue Payment
                    </span>
                    <div className="flex w-[92px] h-[28px] gap-[12px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        AED
                      </span>
                      <span className="font-seoul-namsan font-normal text-ad text-[17px] leading-[27px]">
                        1.634.560
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>
              </div>

              {/* Timeline */}
              <TimeLine />
            </div>

            {/* right side */}
            <div className="flex flex-col w-[472px] h-[1452px] gap-[36px]">
              {/* buyer */}
              <div className="flex flex-col w-[472px] h-[541px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[49px] gap-[8px]">
                  <div
                    className="flex justify-between hover:cursor-pointer"
                    onClick={() => setIsBuyerCompActive(true)}
                  >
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
                      City, Country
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

              {/* purchase document */}
              <div className="flex flex-col w-[472px] h-[233px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[49px] gap-[8px] pt-[16px]">
                  <div
                    className="flex justify-between w-[472px] h-[25px] gap-[12px] hover:cursor-pointer"
                    onClick={() => setIsPurshaseDocActive(true)}
                  >
                    <span className="font-PenumbraSansStd text-[18px] leading-[21px] tracking-[5%] text-[#01407E]">
                      Purchase Document
                    </span>
                    <img
                      src="/icons/document.svg"
                      alt="document"
                      className="w-[20px] h-[20px]"
                    />
                  </div>
                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="flex flex-col w-[472px] h-[164px] gap-[16px]">
                  <div className="flex justify-between w-[472px] h-[28px] gap-[6px]">
                    <span className="font-SeoulNamsan text-[17px] leading-[27px] tracking-[-0.25%]">
                      Expression of Interest (EOI)
                    </span>
                    <div className="flex justify-end w-[160px] h-[28px] gap-[12px]">
                      <span className="font-SeoulNamsan text-[17px] leading-[28px] tracking-[-0.25%] text-right align-bottom">
                        N/A
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="flex flex-col w-[472px] h-[164px] gap-[16px]">
                  <div className="flex justify-between w-[472px] h-[28px] gap-[6px]">
                    <span className="font-SeoulNamsan text-[17px] leading-[27px] tracking-[-0.25%]">
                      Reservation Form
                    </span>
                    <div className="flex justify-end w-[160px] h-[28px] gap-[12px]">
                      <span className="font-SeoulNamsan text-[17px] leading-[28px] tracking-[-0.25%] text-right align-bottom">
                        13 December 2024
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>
                <div className="flex flex-col w-[472px] h-[164px] gap-[16px]">
                  <div className="flex justify-between w-[472px] h-[28px] gap-[6px]">
                    <span className="font-SeoulNamsan text-[17px] leading-[27px] tracking-[-0.25%]">
                      Sales Purchase Agreement (SPA)
                    </span>
                    <div className="flex justify-end w-[160px] h-[28px] gap-[12px]">
                      <span className="font-SeoulNamsan text-[17px] leading-[28px] tracking-[-0.25%] text-right align-bottom">
                        02 February 2025
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>
              </div>

              {/* property registration */}
              <div className="flex flex-col w-[472px] h-[233px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[49px] gap-[8px] pt-[16px]">
                  <div
                    className="flex justify-between w-[472px] h-[25px] gap-[12px] hover:cursor-pointer"
                    onClick={() => setIsPropertyActive(true)}
                  >
                    <span className="font-PenumbraSansStd text-[18px] leading-[21px] tracking-[5%] text-[#01407E]">
                      Property Registration
                    </span>
                    <img
                      src="/icons/document.svg"
                      alt="document"
                      className="w-[20px] h-[20px]"
                    />
                  </div>
                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="flex flex-col w-[472px] h-[164px] gap-[16px]">
                  <div className="flex justify-between w-[472px] h-[28px] gap-[6px]">
                    <span className="font-SeoulNamsan text-[17px] leading-[27px] tracking-[-0.25%]">
                      Expression of Interest (EOI)
                    </span>
                    <div className="flex justify-end w-[160px] h-[28px] gap-[12px]">
                      <span className="font-SeoulNamsan text-[17px] leading-[28px] tracking-[-0.25%] text-right align-bottom">
                        N/A
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="flex flex-col w-[472px] h-[164px] gap-[16px]">
                  <div className="flex justify-between w-[472px] h-[28px] gap-[6px]">
                    <span className="font-SeoulNamsan text-[17px] leading-[27px] tracking-[-0.25%]">
                      Oqood Certificate
                    </span>
                    <div className="flex justify-end w-[160px] h-[28px] gap-[12px]">
                      <span className="font-SeoulNamsan text-[17px] leading-[28px] tracking-[-0.25%] text-right align-bottom">
                        13 December 2024
                      </span>
                    </div>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>
                <div className="flex flex-col w-[472px] h-[164px] gap-[16px]">
                  <div className="flex justify-between w-[472px] h-[28px] gap-[6px]">
                    <span className="font-SeoulNamsan text-[17px] leading-[27px] tracking-[-0.25%]">
                      Title Deed
                    </span>
                  </div>

                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>
              </div>

              {/* investment history */}
              <div className="flex flex-col w-[472px] h-[337px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[49px] gap-[8px] pt-[16px]">
                  <div className="flex justify-between w-[472px] h-[25px] gap-[12px]">
                    <span className="font-PenumbraSansStd text-[18px] leading-[21px] tracking-[5%] text-[#01407E]">
                      Investment History
                    </span>
                    <img
                      src="/icons/document.svg"
                      alt="document"
                      className="w-[20px] h-[20px]"
                    />
                  </div>
                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="flex w-[472px] h-[56px] gap-[8px]">
                  <div className="flex w-[328px] h-[56px] gap-[16px]">
                    <img
                      src="/temp-images/dcl.jpeg"
                      alt="property"
                      className="w-[92px] h-[56px] rounded-[3px]"
                    />
                    <div className="flex flex-col w-[198px] h-[52px]">
                      <span className="font-SeoulNamsan font-normal text-[24px] leading-[28px] tracking-[0.01em] align-bottom text-[#000000]">
                        Property Name
                      </span>
                      <span className="font-SeoulNamsan font-normal text-[15px] leading-[24px] tracking-[0.01em] align-bottom text-[#717375]">
                        Community, Emirate, UAE
                      </span>
                    </div>
                  </div>
                  <div className="w-[136px] h-[56px] pt-[6px]">
                    <div className="flex gap-[10px]">
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[28px] tracking-[0.01em] align-bottom ">
                        AED
                      </span>
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[28px] tracking-[0.01em] align-bottom ">
                        99,1234,456
                      </span>
                    </div>
                    <span className=""></span>
                  </div>
                </div>

                <div className="w-[472px] border border-[#D8DCE0]"></div>

                <div className="flex w-[472px] h-[56px] gap-[8px]">
                  <div className="flex w-[328px] h-[56px] gap-[16px]">
                    <img
                      src="/temp-images/dcl.jpeg"
                      alt="property"
                      className="w-[92px] h-[56px] rounded-[3px]"
                    />
                    <div className="flex flex-col w-[198px] h-[52px]">
                      <span className="font-SeoulNamsan font-normal text-[24px] leading-[28px] tracking-[0.01em] align-bottom text-[#000000]">
                        Property Name
                      </span>
                      <span className="font-SeoulNamsan font-normal text-[15px] leading-[24px] tracking-[0.01em] align-bottom text-[#717375]">
                        Community, Emirate, UAE
                      </span>
                    </div>
                  </div>
                  <div className="w-[136px] h-[56px] pt-[6px]">
                    <div className="flex gap-[10px]">
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[28px] tracking-[0.01em] align-bottom ">
                        AED
                      </span>
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[28px] tracking-[0.01em] align-bottom ">
                        99,1234,456
                      </span>
                    </div>
                    <span className=""></span>
                  </div>
                </div>

                <div className="w-[472px] border border-[#D8DCE0]"></div>

                <div className="flex w-[472px] h-[56px] gap-[8px]">
                  <div className="flex w-[328px] h-[56px] gap-[16px]">
                    <img
                      src="/temp-images/dcl.jpeg"
                      alt="property"
                      className="w-[92px] h-[56px] rounded-[3px]"
                    />
                    <div className="flex flex-col w-[198px] h-[52px]">
                      <span className="font-SeoulNamsan font-normal text-[24px] leading-[28px] tracking-[0.01em] align-bottom text-[#000000]">
                        Property Name
                      </span>
                      <span className="font-SeoulNamsan font-normal text-[15px] leading-[24px] tracking-[0.01em] align-bottom text-[#717375]">
                        Community, Emirate, UAE
                      </span>
                    </div>
                  </div>
                  <div className="w-[136px] h-[56px] pt-[6px]">
                    <div className="flex gap-[10px]">
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[28px] tracking-[0.01em] align-bottom ">
                        AED
                      </span>
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[28px] tracking-[0.01em] align-bottom ">
                        99,1234,456
                      </span>
                    </div>
                    <span className=""></span>
                  </div>
                </div>

                <div className="w-[472px] border border-[#D8DCE0]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
