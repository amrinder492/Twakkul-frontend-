"use client";
import { useState } from "react";
import BuyCreditsCard from "@/components/profileForms/credits/BuyCreditsCard";

interface historyInterface {
  id: number;
  date: string;
  title: string;
}

const historyConfig: historyInterface[] = [
  { id: 1, date: "16 Aug 24", title: "Property Name" },
  { id: 2, date: "16 Aug 24", title: "Property Name" },
  { id: 3, date: "16 Aug 24", title: "Property Name" },
  { id: 4, date: "16 Aug 24", title: "Property Name" },
  { id: 5, date: "16 Aug 24", title: "Property Name" },
  { id: 6, date: "16 Aug 24", title: "Property Name" },
  { id: 7, date: "16 Aug 24", title: "Property Name" },
  { id: 8, date: "16 Aug 24", title: "Property Name" },
  { id: 9, date: "16 Aug 24", title: "Property Name" },
  { id: 10, date: "16 Aug 24", title: "Property Name" },
  { id: 11, date: "16 Aug 24", title: "Property Name" },
  { id: 12, date: "16 Aug 24", title: "Property Name" },
  { id: 13, date: "16 Aug 24", title: "Property Name" },
  { id: 14, date: "16 Aug 24", title: "Property Name" },
  { id: 15, date: "16 Aug 24", title: "Property Name" },
  { id: 16, date: "16 Aug 24", title: "Property Name" },
  { id: 17, date: "16 Aug 24", title: "Property Name" },
  { id: 18, date: "16 Aug 24", title: "Property Name" },
];

function ProfileCredits({clientSide = false}: {clientSide?: boolean}) {
  const [isBuyCreditActive, setisBuyCreditActive] = useState(false);

  function getBuyCredit() {
    setisBuyCreditActive(!isBuyCreditActive);
  }

  return (
    <>
      {/* Credits component */}
      
      {/* buy credit component */}
      <div className="flex flex-col border w-full h-auto gap-6 py-10 px-[72px]">
      {isBuyCreditActive && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setisBuyCreditActive(false)}
        >
          <BuyCreditsCard getBuyCredit={getBuyCredit} clientSide={clientSide}/>
        </div>
      )}

          {/* heading */}
        <div className="flex flex-col w-full gap-2">
          <span className={`w-full h-[16px] font-PenumbraSansStd h-2b  ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'}`}>
            Credits
          </span>
          <div className="border w-full text-[#D8DCE0]"></div>
        </div>
        {/* Available credits */}
        <div className="flex w-full justify-between h-auto gap-6 flex-col md:flex-row">
          <div className="w-full flex justify-between bg-[#FFFFFF] border border-[#E6E6E6] rounded-[4px] px-9 py-[20px] items-center">
            <span className=" web-h-0 ">
              Available Credits
            </span>
            <span className={` pt-[2px] web-h-0 font-SeoulNamsan  ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'}`}>
              27
            </span>
          </div>
          <button
            type="submit"
            className={` flex w-[260px] h-[68px] justify-center items-center relative shadow-md shadow-[#0000001F]  h-2b text-[#FFE6E6] rounded-[4px]  ${clientSide ? 'bg-main-blue' : 'bg-main'}`}
            onClick={() => getBuyCredit()}
          >
              ADD CREDITS
          </button>
        </div>
        {/* Credit history */}
        <div className="flex flex-col w-full h-auto gap-[24px]">
          <div className="flex flex-col w-full h-auto gap-2">
            <div className="w-full h-[68px] flex justify-between rounded-[4px] border border-[#E6E6E6] bg-[#FFFFFF] pt-[24px] pr-[36px] pb-[20px] pl-[36px]">
              <span className="w-full h-[30px] font-SeoulNamsan web-h-2">
                Credit Transaction History
              </span>
            </div>
            <div className="flex flex-col w-full h-auto gap-1 max-h-[994px] overflow-y-scroll no-scrollbar">
              {historyConfig.map((value) => (
                <div key={value.id} className="flex w-full h-[67px] gap-[12px]">
                  <div className="flex w-full h-[67px] gap-[12px] border border-solid border-[#E6E6E6] rounded-[4px] bg-[#FFFFFF] px-9 py-5">
                    <span className="whitespace-nowrap  web-b-2 text-[#0A0A0A]">
                      {value.date}
                    </span>
                    <div className="flex w-full h-[27px] gap-[12px]">
                      <span className="whitespace-nowrap web-b-2">
                        {value.title}
                      </span>
                      <span className="whitespace-nowrap web-b-2 text-[#717375]">
                        Description
                      </span>
                    </div>
                    <span className="w-[24px] h-[27px] font-SeoulNamsan web-b-2">
                      3
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProfileCredits;
