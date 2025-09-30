"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathName = usePathname();

  const [showList, setShowList] = useState(false); // State for dropdown
  const [signedIn, setSignedIn] = useState(false);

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
        <div className="lg:h-9 h-6 w-full bg-main px-9 lg:py-[10px] flex items-center gap-6">
          <img src="/icons/linkedin.svg" alt="linkedin" />
          <img src="/icons/insta.svg" alt="insta" />
          <img src="/icons/facebook.svg" alt="facebook" />
          <img src="\icons\x.svg" alt="x" />
          <img src="\icons\youtube.svg" alt="youtube" />
        </div>

      {/* //  Navbar */}
      <div className="flex justify-between items-center gap-4 h-full max-sm:py-2 sm:h-[72px] w-full border-[1px] border-[#D8DCE0] px-9">
        {/* // first  */}
            <div className="flex my-auto max-w-[336px] w-fit gap-3 xl:w-full justify-between lg:h-11 h-8 items-center">
           <Link href={'/'}>
           <img src='\icons\logo-black.svg' alt="logo" className='lg:h-[30px] h-6 my-auto'/>
           </Link>

            {(pathName.length == 1 || pathName.includes('secondary')) && <Link href={'/map'} className="max-sm:hidden lg:h-11 h-9  w-[96px] rounded-[24px] border-[1px] border-[#D8DCE0] bg-[#F8F8F8] xl:pt-[2px] flex font-PenumbraSansStd text-[12px] tracking-[0.03em] leading-[21px] text-[#0A0A0A] items-center justify-center gap-2 shadow-[0px_4px_8px_0px_#0000001F]">
               <div className="w-16 h-7 flex m-auto  items-center justify-center">
               <img src="\icons\map.svg" alt="map" className='w-6 h-6 mx-auto my-[7px] max-lg:mt-1' />
               MAP
               </div>
           </Link>}
            </div>

        {/* // second  */}
            <div className="max-md:hidden xl:max-w-[400px] max-w-[340px] max-h-10 w-full flex flex-row justify-between items-center tab text-center pt-3">

                <Link href={'/'} className="max-w-[69px] h-auto w-full flex-c gap-1 text-red-600">
                    <img src={pathName.length == 1 ? "/icons/ruler&penRed.svg" : "/icons-svg/SVG-Main-Nav-Bar/ruler&pen.svg"} alt="ruler&pen" className='max-h-4 max-w-4 h-full w-full mx-auto'/>
                    <div className={`${pathName.length == 1 ? 'text-[#AD0505]' : 'text-[#0A0A0A]'}   -mt-[2px]`}>OFF PLAN</div>
                </Link>

                <Link href={'/secondary'} className="max-w-[69px] h-auto w-full gap-1 text-red-600">
                    <img src={pathName.includes('secondary') ? "/icons/buildingRed.svg" :"/icons-svg/SVG-Main-Nav-Bar/building-4.svg"}  alt="building" className='max-h-4 max-w-4 h-full w-full mx-auto '/>
                    <div className={`${pathName.includes('secondary') ?'text-[#AD0505]' :'text-[#0A0A0A]'} lg:text-[11px]`}>Secondary</div>
                </Link>

                <Link href={'/portfolio/purchased'} className="max-w-[69px] h-auto w-full gap-1 ">
                    <img src={pathName.includes('portfolio') ? "/icons/portfolioRed.svg" :"/icons-svg/SVG-Main-Nav-Bar/Icon.svg"} alt="portfolio" className='max-h-4 max-w-4 h-full w-full mx-auto'/>
                    <div className={`${ pathName.includes('portfolio') ?'text-[#AD0505]' :'text-[#0A0A0A]'} lg:text-[11px]`}>Portfolio</div>
                </Link>

                <Link href={'/referrals/dashboard'} className="max-w-[60px] h-auto w-full gap-1 ">
                    <img src={pathName.includes('referrals') ? "/icons/peopleRed.svg" :"/icons-svg/SVG-Main-Nav-Bar/people.svg"} alt="people" className='max-h-4 max-w-4 h-full w-full mx-auto'/>
                    <div className={`${ pathName.includes('referrals') ?'text-[#AD0505]' :'text-[#0A0A0A]'} lg:text-[11px]`}>Referrals</div>
                </Link>

                <Link href={'/profile/personalInfo'} className="max-w-[46px] h-auto w-full gap-1 ">
                    <img src={pathName.includes('profile') ? "/icons/profileRed.svg" :"/icons-svg/SVG-Main-Nav-Bar/User.svg"} alt="profile" className='max-h-4 max-w-4 h-full w-full mx-auto'/>


              <div
                className={`${
                  pathName.includes("profile")
                    ? "text-[#AD0505]"
                    : "text-[#0A0A0A]"
                } lg:text-[11px]`}
              >
                Profile
              </div>
            </Link>
          </div>

          {/* // thrid  */}
          <div className="relative flex justify-end my-auto max-w-[336px] gap-3 h-11">
            <div className="w-11 h-11 bg-[#F8F8F8] rounded-full">
              <button
                onClick={() => {
                  setShowList(true);
                }}
                className="flex justify-center items-center w-11 h-11 overflow-hidden border-1p-e6 rounded-full"
              >
                <img
                  src="/icons-svg/SVG-App-Bar/setting-4.svg"
                  alt="setting"
                  className="h-6 w-6 "
                />
              </button>

              {/* // Property Listings */}
              {showList === true && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                  <div className="relative w-[330px] xl:w-[440px] h-[230px] xl:h-[272px] rounded-lg border-1p flex-c gap-6 bg-white shadow-[0px_0px_18px_0px_#00000014] pt-6 px-8 z-50">
                    <div className="w-full h-fit flex-c gap-2">
                      <button
                        onClick={() => {
                          setShowList(false);
                        }}
                        className="text-red-600"
                      >
                        <img
                          src="/icons/cancel.svg"
                          alt="cancel"
                          className="absolute top-4 right-4"
                        />
                      </button>
                      <h4 className="xl:text-[18px] text-base text-ad leading-[21px] tracking-[5%] font-PenumbraSansStd ">
                        Filter
                      </h4>
                      <div className="w-full border-05p "></div>
                    </div>
                    <div className="w-full h-[129px] px- 8 flex-c gap-6">
                      <Link
                        href={"/portfolio/selling/all"}
                        className="w-full h-[27px] flex gap-4"
                      >
                        <div className="rounded-full border-[1px] border-[#AD0505] h-5 w-5">
                          {pathName == "/portfolio/selling/all" && (
                            <div className="w-3 h-3 bg-[#AD0505] rounded-full mx-auto mt-[3px]"></div>
                          )}
                        </div>
                        <h5>View All Your Property Listings</h5>
                      </Link>
                      <Link
                        href={"/portfolio/selling/active"}
                        className="w-full h-[27px] flex gap-4"
                      >
                        <div className="rounded-full border-[1px] border-[#AD0505] h-5 w-5">
                          {pathName == "/portfolio/selling/active" && (
                            <div className="w-3 h-3 bg-[#AD0505] rounded-full mx-auto mt-[3px]"></div>
                          )}
                        </div>
                        <h5>View Your Active Listings</h5>
                      </Link>
                      <Link
                        href={"/portfolio/selling/expired"}
                        className="w-full h-[27px] flex gap-4"
                      >
                        <div className="rounded-full border-[1px] border-[#AD0505] h-5 w-5">
                          {pathName == "/portfolio/selling/expired" && (
                            <div className="w-3 h-3 bg-[#AD0505] rounded-full mx-auto mt-[3px]"></div>
                          )}
                        </div>
                        <h5>View Your Expired Listings</h5>
                      </Link>
                    </div>

                    <div className=""></div>
                  </div>
                </div>
              )}
            </div>

            <div className="w-11 h-11 bg-[#F8F8F8] rounded-full relative flex justify-center items-center">
              {/* <img src="\icons\search.svg" alt="search" /> */}
              <img src="/icons-svg/SVG-App-Bar/search-normal.svg" alt="search" className="h-5 w-5" />
            </div>

            <div className="w-11 h-11 border-1p-e6 bg-[#F8F8F8] rounded-full relative">
              <img
                src="/icons-svg/SVG-App-Bar/notification-bing.svg"
                alt="bell"
                className="h-6 w-6 mx-auto mt-[10px]"
              />
              <div className="absolute -top-1 -right-4 rounded-full bg-[#AD0505] text-white h-6 w-6 pl-[8px]">
                5
              </div>
            </div>

            {!signedIn && <Link
              href={"/auth"}
              className="max-[480px]:hidden w-[88px] h-11 border-1p bg-[#F8F8F8] rounded-full px-[18px] text-[13px] py-3 text-black font-PenumbraSansStd" >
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

        {/* // Scroll buttons */}
        {/* <div className="border-[#D8DCE0] border-[1px] border-t-0">
       <NavSlider/>
       </div> */}
      </div>
    </div>
  );
};

export default Header;
