// 'use client'
import BarChartThreeParts from "@/components/charts/BarChartThreeParts";
import LineChartThreeLines from "@/components/charts/LineChartThreeLines";
import PieChartThreeParts from "@/components/charts/PieChartThreeParts";
import ProgressBar from "@/components/referrals/ProgressBar";
import React from "react";
// import Image from "next/image";
import ReferralChart from "@/components/charts/ReferralChart";

const page = () => {
  const lineChartData = [
    { Year: "1", shares: 100, referrals: 900, conversations: 1100 },
    { Year: "2", shares: 200, referrals: 950, conversations: 1150 },
    { Year: "3", shares: 400, referrals: 1000, conversations: 1200 },
    { Year: "4", shares: 600, referrals: 1100, conversations: 1300 },
    { Year: "5", shares: 900, referrals: 1200, conversations: 1400 },
    { Year: "6", shares: 1200, referrals: 1400, conversations: 1600 },
    { Year: "7", shares: 1500, referrals: 1600, conversations: 1800 },
    { Year: "8", shares: 1800, referrals: 1800, conversations: 2000 },
    { Year: "9", shares: 2000, referrals: 1900, conversations: 2200 },
    { Year: "10", shares: 2200, referrals: 2000, conversations: 2400 },
  ];

  const pieChartData = [
    {
      name: "ASU",
      value: 40,
    },
    {
      name: "SUNPY",
      value: 20,
    },
    {
      name: "SUMP",
      value: 30,
    },
  ];

  const barChartData = [
    { name: "1", commission: 30, credits: 20, purchase: 40 },
    { name: "2", commission: 50, credits: 30, purchase: 60 },
    { name: "3", commission: 60, credits: 40, purchase: 50 },
    { name: "4", commission: 40, credits: 30, purchase: 70 },
    { name: "5", commission: 80, credits: 50, purchase: 90 },
    { name: "6", commission: 90, credits: 60, purchase: 100 },
    { name: "7", commission: 100, credits: 70, purchase: 80 },
    { name: "8", commission: 85, credits: 50, purchase: 90 },
    { name: "9", commission: 75, credits: 40, purchase: 80 },
    { name: "10", commission: 90, credits: 60, purchase: 100 },
    { name: "11", commission: 100, credits: 70, purchase: 80 },
  ];

  return (
    <div>
      <div className="w-full h-fit flex max-md:flex-wrap md:gap-6 gap-3 p-6 md:p-9 ">
        <div className="min-w-[324px] w-full md:w-1/4  h-[316px] flex-c gap-6 bg-white">
          <div className="w-full md:h-[92px] h-20 rounded-lg md:p-9 p-5 flex justify-between gap-3 border-1p">
            <h4 className="heading-1 my-auto">TIER</h4>
            <h4 className="heading-1 my-auto">1</h4>
          </div>
          <div className="bg-g2 rounded-lg">
            <div className="w-full min-w-[320px] h-[200px] rounded-lg bg-lines flex-c md:gap-6 gap-3 py-6 px-9">
              <div className="w-full font-PenumbraSansStd flex justify-between text-white md:text-[36px] text-[28px] md:leading-10 leading-9 md:tracking-[5%]">
                <h4 className="w-20 ">FREE MONEY</h4>
                <img
                  src="/icons/rightArraowWhite2.svg"
                  alt="rightArrowGrey"
                  className="w-[18px] h-[36px] mt-1"
                />
              </div>
              <h3 className="text-white web-b-0 font-SeoulNamsan">
                Refer now and earn without limits
              </h3>

              <div className=""></div>
            </div>
          </div>
        </div>

        {/* //   ProgressBar   */}
        <div className="w-full md:w-3/4 h-full">
          <ProgressBar tier={5} />
        </div>
      </div>

      {/* // Chart Section  */}
      <div className="w-full h-fit p-3 md:p-9 flex-c gap-6 bg-[#F4F3EF] ">
        {/* First Chart Section */}
        <div className="w-full flex max-xl:flex-wrap justify-center gap-6">
          {/* // Line Chart  */}
          <div className="max-xl:max-w-[440px] w-full xl:w-1/3 min-h-[615px] rounded-lg border-1p pt-10 pb-9 px-9 flex-c gap-6 bg-white">
            {/* // Heading  */}
            <div className="w-full flex-c gap-2 ">
              <div className="w-full h-[22px] flex justify-between items-center gap-3">
                <h4 className='text-[#AD0505] h-2b font-PenumbraSansStd'>Activity</h4>
                <span className='flex gap-3  text-[14px] md:text-[17px] leading-[27px] tracking-[-0.25%]'>
                  This Year
                  <span className="h-fit mt-2">
                    <img
                      src="/icons/rightArrow.svg"
                      alt="arrow"
                      className="rotate-90 w-2 h-[14px] "
                    />
                  </span>
                </span>
              </div>
              <div className="w-full border-05p"></div>
            </div>

            {/* // Chart */}
            <div className="flex justify-center min-h-[230px] items-center ">
              <LineChartThreeLines data={lineChartData} />
            </div>

            {/* // Legend */}
            <div className="w-fit flex flex-wrap gap-6 mx-auto">
              <div className=" flex gap-[6px] items-center">
                <div className="w-3 h-3 bg-[#6A0303] rounded-full pb-[1px]"></div>
                <span>Conversions</span>
              </div>
              <div className=" flex gap-[6px] items-center">
                <div className="w-3 h-3 bg-[#AD0505] rounded-full pb-[1px]"></div>
                <span>Referrals</span>
              </div>
              <div className=" flex gap-[6px] items-center">
                <div className="w-3 h-3 bg-[#E90707] rounded-full pb-[1px]"></div>
                <span>Shares</span>
              </div>
            </div>

            {/* // Rate Section  */}
            <div className="w-full pt-4 flex-c gap-3 text-[17px] leading-[27px] tracking-[-0.25%]">
              <div className="w-full h-[27px] flex justify-between">
                <span>Share Rate</span>
                <span>72%</span>
              </div>
              <div className="border-05p"></div>
              <div className="w-full h-[27px] flex justify-between">
                <span>Referral Rate</span>
                <span>63%</span>
              </div>
              <div className="border-05p"></div>
              <div className="w-full h-[27px] flex justify-between">
                <span>Conversion Rate</span>
                <span>26%</span>
              </div>
              <div className="border-05p"></div>
            </div>

            {/* // Last Section */}
            <div className="w-full h-[27px] flex justify-between text-[19px] leading-[28px] tracking-[3%]">
              <span>Referral Quality Score</span>
              <span>33</span>
            </div>
          </div>

          {/* // pie Chart */}
          <div className="max-xl:max-w-[440px] w-full xl:w-1/3 min-h-[615px] rounded-lg border-1p pt-10 pb-9 px-9 flex-c gap-6 bg-white">
            {/* // Heading  */}
            <div className="w-full flex-c gap-2 ">
              <div className="w-full h-[22px] flex justify-between items-center gap-3">
                <h4 className='text-[#AD0505] h-2b font-PenumbraSansStd'>Referrals</h4>
                <span className='flex gap-3  text-[14px] md:text-[17px] leading-[27px] tracking-[-0.25%]'>
                  This Quarter
                  <span className="h-fit mt-2">
                    <img
                      src="/icons/rightArrow.svg"
                      alt="arrow"
                      className="rotate-90 w-2 h-[14px] "
                    />
                  </span>
                </span>
              </div>
              <div className="w-full border-05p"></div>
            </div>

            {/* // Chart */}
            <div className="flex justify-center">
              <PieChartThreeParts data={pieChartData} />
            </div>

            {/* // Rate Section  */}
            <div className="w-full h-[157px] pt-4 flex-c gap-3 text-[17px] leading-[27px] tracking-[-0.25%]">
              <div className="w-full h-[27px] flex justify-between">
                <span className="flex gap-2">
                  ASU
                  <img src="/icons/info.svg" alt="info" />
                </span>
                <span>450</span>
              </div>
              <div className="border-05p"></div>
              <div className="w-full h-[27px] flex justify-between">
                <span className="flex gap-2">
                  SUNPY
                  <img src="/icons/info.svg" alt="info" />
                </span>
                <span>1,360</span>
              </div>
              <div className="border-05p"></div>
              <div className="w-full h-[27px] flex justify-between">
                <span className="flex gap-2">
                  SUMP
                  <img src="/icons/info.svg" alt="info" />
                </span>
                <span>27,920</span>
              </div>
              <div className="border-05p"></div>
            </div>

            {/* // Last Section */}
            <div className="w-full h-[27px] flex justify-between text-[19px] leading-[28px] tracking-[3%]">
              <span>Total Referrals</span>
              <span>31,580,600</span>
            </div>
          </div>

          {/* // Bar Chart with Line Chart */}
          <div className="max-xl:max-w-[440px] w-full xl:w-1/3 min-h-[615px] rounded-lg border-1p pt-10 pb-9 px-9 flex-c gap-6 bg-white">
            {/* // Heading  */}
            <div className="w-full flex-c gap-2 ">
              <div className="w-full h-[22px] flex justify-between items-center gap-3">
                <h4 className="text-[#AD0505] text-[15px] md:text-[18px] leading-[21px] tracking-[5%] font-PenumbraSansStd">
                  Earnings
                </h4>
                <span className="flex gap-3  text-[14px] md:text-[17px] leading-[27px] tracking-[-0.25%]">
                  This Year
                  <span className="h-fit mt-2">
                    <img
                      src="/icons/rightArrow.svg"
                      alt="arrow"
                      className="rotate-90 w-2 h-[14px] "
                    />
                  </span>
                </span>
              </div>
              <div className="w-full border-05p"></div>
            </div>

            {/* // Chart */}
            <div>
              <BarChartThreeParts data={barChartData} />
            </div>

            {/* // Legend */}
            <div className="w-full flex flex-wrap gap-6 justify-center mx-auto">
              <div className=" flex gap-[6px] items-center">
                <div className="w-3 h-3 bg-[#6A0303] rounded-full pb-[1px]"></div>
                <span>Comission</span>
              </div>
              <div className=" flex gap-[6px] items-center">
                <div className="w-3 h-3 bg-[#AD0505] rounded-full pb-[1px]"></div>
                <span>Credits</span>
              </div>
              <div className=" flex gap-[6px] w-[159px] items-center">
                <div className="w-3 h-3 bg-[#E90707] rounded-full pb-[1px]"></div>
                <span className="whitespace-nowrap">AV. Purchase Value</span>
              </div>
            </div>

            {/* // Rate Section  */}
            <div className="w-full h-[157px] pt-4 flex-c gap-3 text-[17px] leading-[27px] tracking-[-0.25%]">
              <div className="w-full h-[27px] flex justify-between">
                <span className="flex gap-2">Referral Credits</span>
                <span>1,330</span>
              </div>
              <div className="border-05p"></div>
              <div className="w-full min-h-[27px] h-full flex justify-between">
                <span className="flex gap-2">Referral Commission</span>
                <span className="w-fit flex gap-2">
                  <h4>AED</h4>
                  <h4>7,123,456</h4>
                </span>
              </div>
              <div className="border-05p"></div>
              <div className="w-full h-[27px] flex justify-between">
                <span className="whitespace-nowrap flex gap-2">
                  Avg Purchase Value
                  <img src="/icons/info.svg" alt="info" />
                </span>
                <span className="w-fit flex gap-2">
                  <h4>AED</h4>
                  <h4>1,680,347</h4>
                </span>
              </div>
              <div className="border-05p"></div>
            </div>

            {/* // Last Section */}
            <div className="w-full h-[27px] flex justify-between text-[19px] leading-[28px] tracking-[3%]">
              <span>Total</span>
              <span className="w-fit flex gap-2">
                <h4>AED</h4>
                <h4>270,930,265</h4>
              </span>
            </div>
          </div>
        </div>

        {/* // Second Container */}
        <div className="w-full flex max-xl:flex-wrap justify-center gap-6">
          {/* // Best Referrals */}
          <div className="max-xl:max-w-[440px] gap-5 xl:w-1/3 max-xl:w-full rounded-lg border-1p pt-10 pb-9 px-9 flex-c justify-between bg-white">
            {/* // Heading  */}
            <div className="w-full flex flex-col gap-2 relative">
              <div className="w-full h-[22px] flex justify-between gap-3 items-center">
                <h4 className="text-[#AD0505] h-2b font-PenumbraSansStd uppercase">
                  Best Referrals
                </h4>
                <span className="flex gap-3 text-[14px] md:text-[17px] leading-[27px] tracking-[-0.25%]">
                  This Year
                  <span className="h-fit mt-2">
                    <img
                      src="/icons/rightArrow.svg"
                      alt="arrow"
                      className="rotate-90 w-2 h-[14px] "
                    />
                  </span>
                </span>
              </div>
              <div className="w-full border-05p"></div>
            </div>

            <div className="w-full flex flex-col gap-3">
              <div className="w-full ">
                <div className="w-full h-14 py-1 flex justify-between items-center gap-3 text-[17px] leading-[27px] tracking-[-0.25%]">
                  <div className="w-fit flex gap-2 items-center">
                    <img
                      src="/temp-images/property1.jpeg"
                      alt="image"
                      className="rounded-full  h-12 w-12 "
                    />
                    <h3 className="capitalize">first Sirname</h3>
                  </div>
                  <div className="w-fit flex justify-between gap-6">
                    <h4>AED</h4>
                    <h4>86,230</h4>
                  </div>
                </div>
              </div>

              <div className="border-05p w-full"></div>

              <div className="w-full">
                <div className="w-full h-14 py-1 flex justify-between items-center gap-3 text-[17px] leading-[27px] tracking-[-0.25%]">
                  <div className="w-fit flex gap-2 items-center">
                    <img
                      src="/temp-images/property1.jpeg"
                      alt="image"
                      className="rounded-full  h-12 w-12 "
                    />
                    <h3 className="capitalize">first Sirname</h3>
                  </div>
                  <div className="w-fit flex justify-between gap-6">
                    <h4>AED</h4>
                    <h4>86,230</h4>
                  </div>
                </div>
              </div>

              <div className="border-05p w-full"></div>

              <div className="w-full">
                <div className="w-full h-14 py-1 flex justify-between items-center gap-3 text-[17px] leading-[27px] tracking-[-0.25%]">
                  <div className="w-fit flex gap-2 items-center">
                    <img
                      src="/temp-images/property1.jpeg"
                      alt="image"
                      className="rounded-full  h-12 w-12 "
                    />
                    <h3 className="capitalize">first Sirname</h3>
                  </div>
                  <div className="w-fit flex justify-between gap-6">
                    <h4>AED</h4>
                    <h4>86,230</h4>
                  </div>
                </div>
              </div>

              <div className="border-05p w-full"></div>

              <div className="w-full">
                <div className="w-full h-14 py-1 flex justify-between items-center gap-3 text-[17px] leading-[27px] tracking-[-0.25%]">
                  <div className="w-fit flex gap-2 items-center">
                    <img
                      src="/temp-images/property1.jpeg"
                      alt="image"
                      className="rounded-full  h-12 w-12 "
                    />
                    <h3 className="capitalize">first Sirname</h3>
                  </div>
                  <div className="w-fit flex justify-between gap-6">
                    <h4>AED</h4>
                    <h4>86,230</h4>
                  </div>
                </div>
              </div>

              <div className="border-05p w-full"></div>
              <div className="w-full">
                <div className="w-full h-14 py-1 flex justify-between items-center gap-3 text-[17px] leading-[27px] tracking-[-0.25%]">
                  <div className="w-fit flex gap-2 items-center">
                    <img
                      src="/temp-images/property1.jpeg"
                      alt="image"
                      className="rounded-full  h-12 w-12 "
                    />
                    <h3 className="capitalize">first Sirname</h3>
                  </div>
                  <div className="w-fit flex justify-between gap-6">
                    <h4>AED</h4>
                    <h4>86,230</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ReferralChart />
        </div>
      </div>

      {/* // Last Section  */}
      {/* <div className="h-[324px] w-full border-1p p-9 flex-c gap-4 ">
        <h3 className='text-[24px] leading-[28px] tracking-[1%]'>
          New Properties
        </h3>

        <div className="w-full h-[208px] flex gap-3 overflow-auto no-scrollbar">

          <div className="w-[278px] h-full rounded-[4px] border-1p flex-c gap-2 bg-white  shadow-[0px_0px_18px_0px_#00000014]">
            <div className="relative h-[146px] w-[276px] mx-auto overflow-hidden rounded-t-[4px]">
              <Image 
              src={'/temp-images/property1.jpeg'}
              alt='image'
              fill
              style={{objectFit:'cover' }}
              />
            </div>

            <div className="w-full h-[47px] flex-c justify-between px-3">
              <h3 className='text-[17px] text-[#0A0A0A] leading-[28px] tracking-[1%]'>Property Name</h3>
              <h4 className='text-[15px] text-[#717375] leading-[23px] tracking-[0%]'>Location, City | Developer</h4>
            </div>
          </div>
        
         
          
        </div>
      </div> */}
    </div>
  );
};

export default page;
