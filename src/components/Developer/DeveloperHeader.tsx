"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
// import axios from "axios";
// import { BACKEND_URL_V1 } from "@/lib/constants";

const DeveloperHeader = () => {
  // '#0259B0'
  const pathName = usePathname();
  const [showList, setShowList] = useState(false); // State for dropdown
  const [signedIn, setSignedIn] = useState(false)
  // useEffect(() => {
  //  if(pathName.startsWith('/properties')) {
  //     setShowProperties(true)
  //  }
  // })

  useEffect(() => {
   const token = localStorage.getItem("aToken");
   if(token) {
    setSignedIn(true);
   }
  });

  return (
    <div className={`sticky top-0 z-50`}>
      <div className="max-h-[512px] w-full bg-[#FFFFFF] ">
        {/* //Social Bar */}
        <div className="lg:h-9 h-6 w-full bg-main-blue px-9 lg:py-[10px] flex items-center gap-6">
          <img src="/icons/linkedin.svg" alt="linkedin" />
          <img src="/icons/insta.svg" alt="insta" />
          <img src="/icons/facebook.svg" alt="facebook" />
          <img src="\icons\x.svg" alt="x" />
          <img src="\icons\youtube.svg" alt="youtube" />
        </div>

        {/* //  Navbar */}
        <div className="flex justify-between gap-4 h-[72px] w-full border-[1px] border-[#D8DCE0] px-9">
          {/* // first  */}
          <div className="flex my-auto max-w-[336px] w-fit gap-3 xl:w-full justify-between items-center lg:h-11 h-8">
            <Link href={"/"}>
              <img
                src="\icons\logo-black.svg"
                alt="logo"
                className="lg:h-[30px] h-6 my-auto min-w-[110px] w-full"
              />
            </Link>

            {/* {pathName.includes('') && <Link href={'/map'} className="max-sm:hidden lg:h-11 h-9  w-[96px] rounded-[24px] border-[1px] border-[#D8DCE0] bg-[#F8F8F8] xl:pt-[2px]">
                            <img src="\icons\map.svg" alt="map" className='max-h-[24px] h-fit mx-auto my-[7px] max-lg:mt-1' />
                        </Link>} */}
          </div>

          {/* // second  */}
          <div className="max-md:hidden xl:max-w-[444px] max-w-[410px] max-h-10 w-full flex flex-row justify-between items-center my-auto  font-PenumbraSansStd text-[9px] uppercase text-center">
            {/* <Link href={'/properties/dashboard'} className="max-w-[68px] min-w-[60px] max-h-8 h-full w-full space-y-[5px] ">
                            <img src={(pathName.includes('properties/') && !pathName.includes('transactions/properties') && !pathName.includes('properties/')) ? "/icons/propertiesBlue.svg" : "/icons/properties.svg"} alt="properties" className='max-h-4 max-w-4 h-full w-full mx-auto opacity-80' />
                            <div className={`${(pathName.includes('properties') && !pathName.includes('transactions/properties') && pathName.startsWith('/properties')) ? 'text-[#01407E]' : 'text-[#0A0A0A]'} lg:text-[11px] text-center `}>
                            properties
                            </div>
                        </Link> */}
            <Link
              href={"/properties/dashboard"}
              className="max-w-[68px] min-w-[60px] max-h-8 h-full w-full space-y-2 "
            >
              <img
                src={
                  pathName.includes("properties")
                    ? "/icons/propertiesBlue.svg"
                    : "/icons-svg/SVG-Main-Nav-Bar/buildings-2.svg"
                }
                alt="properties"
                className="max-h-4 max-w-4 h-full w-full mx-auto opacity-80"
              />
              <div
                className={`${
                  pathName.includes("properties")
                    ? "text-[#01407E]"
                    : "text-[#0A0A0A]"
                } lg:text-[11px] text-center `}
              >
                properties
              </div>
            </Link>

            <Link
              href={"/crm/leads"}
              className="max-w-[69px] max-h-8 h-full w-full space-y-2 "
            >
              <img
                src={
                  pathName.includes("crm")
                    ? "/icons/inboxBlue.svg"
                    : "/icons-svg/SVG-Main-Nav-Bar/message.svg"
                }
                alt="crm"
                className="max-h-4 max-w-4 h-full w-full mx-auto "
              />
              <div
                className={`${
                  pathName.includes("crm") ? "text-[#01407E]" : "text-[#0A0A0A]"
                } lg:text-[11px]`}
              >
                CRM
              </div>
            </Link>

            <Link
              href={"/transactions/dasboard"}
              className="max-w-[84px] max-h-8 h-full w-full space-y-2 "
            >
              <img
                src={
                  pathName.includes("transactions")
                    ? "/icons/transactionsBlue.svg"
                    : "/icons-svg/SVG-General/task_2.svg"
                }
                alt="portfolio"
                className="max-h-4 max-w-4 h-full w-full mx-auto"
              />
              <div
                className={`${
                  pathName.includes("transactions")
                    ? "text-[#01407E]"
                    : "text-[#0A0A0A]"
                } lg:text-[11px] `}
              >
                Transactions
              </div>
            </Link>

            <Link
              href={"/revenue/dasboard"}
              className="max-w-[60px] max-h-8 h-full w-full space-y-2 "
            >
              <img
                src={
                  pathName.includes("revenue")
                    ? "/icons/revenueBlue.svg"
                    : "/icons-svg/SVG-Main-Nav-Bar/Revenue.svg"
                }
                alt="revenue"
                className="max-h-4 max-w-4 h-full w-full mx-auto"
              />
              <div
                className={`${
                  pathName.includes("revenue")
                    ? "text-[#01407E]"
                    : "text-[#0A0A0A]"
                } lg:text-[11px]`}
              >
                revenue
              </div>
            </Link>

            <Link
              href={"/books/earnings/customers"}
              className="max-w-[60px] max-h-8 h-full w-full space-y-2 "
            >
              <img
                src={
                  pathName.includes("books")
                    ? "/icons/booksBlue.svg"
                    : "/icons-svg/SVG-Main-Nav-Bar/calculator.svg"
                }
                alt="books"
                className="max-h-4 max-w-4 h-full w-full mx-auto"
              />
              <div
                className={`${
                  pathName.includes("books")
                    ? "text-[#01407E]"
                    : "text-[#0A0A0A]"
                } lg:text-[11px]`}
              >
                Books
              </div>
            </Link>

            <Link
              href={"/account/company-information"}
              className="max-w-[46px] max-h-8 h-full w-full space-y-2 "
            >
              <img
                src={
                  pathName.includes("account")
                    ? "/icons/profileBlue.svg"
                    : "/icons-svg/SVG-Main-Nav-Bar/User.svg"
                }
                alt="account"
                className="max-h-4 max-w-4 h-full w-full mx-auto"
              />
              <div
                className={`${
                  pathName.includes("account")
                    ? "text-[#01407E]"
                    : "text-[#0A0A0A]"
                } lg:text-[11px]`}
              >
                Account
              </div>
            </Link>
          </div>

          {/* // thrid  */}
          <div className="relative flex justify-end my-auto max-w-[336px] gap-3 h-11">
            <div className="w-11 h-11 border-[1px] border-[#E6E6E6] bg-[#F8F8F8] rounded-full">
              <button
                onClick={() => {
                  setShowList(true);
                }}
              >
                {" "}
                <img src="\icons\setting.svg" alt="setting" />
              </button>

              {/* // Property Listings */}
              {showList === true && (
                <div className="absolute w-[330px] xl:w-[440px] h-[230px] xl:h-[272px] rounded-lg border-1p flex-c gap-6 bg-white shadow-[0px_0px_18px_0px_#00000014] right-10 top-20  pt-9 px-8 z-50">
                  <div className="w-full max-h-16 h-fit flex-c gap-2 lg:gap-3">
                    <button
                      onClick={() => {
                        setShowList(false);
                      }}
                      className="absolute top-4 right-4 text-[#01407E]"
                    >
                      <img
                        src="/icons/cancel.svg"
                        alt="cancel"
                        className="xl:h-4 h-3 w-3 xl:w-4 "
                      />
                    </button>
                    <h4 className="text-[#01407E] h-2b ">Filter</h4>
                    <div className="w-full border-05p "></div>
                  </div>
                  <div className="w-full h-[129px] px- 8 flex-c gap-6 web-b-1">
                    <Link href={""} className="w-full h-[27px] flex gap-4">
                      <div className="rounded-full border-[1px] border-[#01407E] h-5 w-5">
                        {pathName == "/portfolio/selling/all" && (
                          <div className="w-3 h-3 bg-[#01407E] rounded-full mx-auto mt-[3px]"></div>
                        )}
                      </div>
                      <h5>View All Users</h5>
                    </Link>
                    <Link href={""} className="w-full h-[27px] flex gap-4">
                      <div className="rounded-full border-[1px] border-[#01407E] h-5 w-5">
                        {pathName == "/portfolio/selling/active" && (
                          <div className="w-3 h-3 bg-[#01407E] rounded-full mx-auto mt-[3px]"></div>
                        )}
                      </div>
                      <h5>View Active Users</h5>
                    </Link>
                    <Link href={""} className="w-full h-[27px] flex gap-4">
                      <div className="rounded-full border-[1px] border-[#01407E] h-5 w-5">
                        {pathName == "/portfolio/selling/expired" && (
                          <div className="w-3 h-3 bg-[#01407E] rounded-full mx-auto mt-[3px]"></div>
                        )}
                      </div>
                      <h5>View Inactive Users</h5>
                    </Link>
                  </div>

                  <div className=""></div>
                </div>
              )}
            </div>

            <Link
              href={"/properties/create"}
              className="w-11 h-11 border-[1px] border-[#E6E6E6] bg-[#F8F8F8] rounded-full cursor-pointer"
            >
              <img
                src="\icons\pluse.svg"
                alt="pluse"
                className="h-5 w-5 mx-auto mt-[11px]"
              />
            </Link>

            <div className="w-11 h-11 border-[1px] border-[#E6E6E6] bg-[#F8F8F8] rounded-full relative">
              <img
                src="/icons-svg/SVG-App-Bar/notification-bing.svg"
                alt="bell"
                className="h-6 w-6 mx-auto mt-[9px]"
              />
              <div className="absolute -top-1 -right-4 rounded-full bg-[#AD0505] text-white h-6 w-6 pl-[8px]">
                5
              </div>
            </div>

            {!signedIn && <Link
              href={"/sign-in"}
              className="max-[480px]:hidden w-[88px] h-11 border-[1px] border-[#D8DCE0] bg-[#F8F8F8] rounded-full px-[18px] text-[13px] py-3 text-black font-PenumbraSansStd">
              {/* <img src="\icons\setting.svg" alt="setting" /> */}
              Sign in
            </Link>}
            {signedIn && <button
              className={`max-[480px]:hidden w-[88px] h-11 border-[1px] border-[#D8DCE0] bg-[#F8F8F8] rounded-full  text-[13px] text-black font-PenumbraSansStd justify-between items-center`} >
              <div className="flex gap-1 w-full justify-between items-center pl-3 pr-[2px]">
                <img src="/icons/homburger.svg" alt="image" className="h-5 w-5" />
                <img src="/icons/placeholderAvatar.png" alt="image" className="rounded-full h-10 w-10 mt-[1px]" />
              </div> 
            </button>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperHeader;
