'use client'

import Image from "next/image";
import React, { useState } from "react";


export enum showList {
    UnitPrice = 'UnitPrice',
    Inventory = 'Inventory',
    PaymentPlans = 'PaymentPlans',
    AdditionalCost = 'AdditionalCost',
}
const ApartmentListing = ({ShowProps = showList.UnitPrice, page = true}: {ShowProps?: showList, page?: boolean}) => {

    const [show, setShow] = useState<showList>(ShowProps)
    return (
        <div className={`px-9 w-full  ${page && ' py-[72px]' }`}>
            <div className=" max-w-[1024px] bg-white rounded-2xl w-full mx-auto overflow-  shadow-[0px_0px_18px_0px_#00000014] flex h-full">

                {/* // left side   */}
                <div className="max-w-[340px] w-full max- h-[660px] border-1p border-[#E6E6E6] rounded-tl-[16px] rounded-bl-[16px] py-7 pt-7 px-8 flex flex-col gap-4 bg-[#F4F3EF] pb-11 ">

                    {/* //   Unit & Price   */}
                    <button onClick={() => { setShow(showList.UnitPrice) }} className={`h-11 max-w-[276px] w-full pt-4 text-[#0A0A0A] pb-[6px] text-left flex justify-between flex-c gap-2  ${show === showList.UnitPrice && ' text-[#AD0505]  !font-PenumbraSansStd'}`}>
                        <div className="flex justify-between items-center">
                        <h4 className={` ${ show === showList.UnitPrice ? 'h-2b' : 'web-h-2'}`}>Units and Pricing</h4>
                        {/* {show !== showList.UnitPrice && <img src="/icons/rightArrowGrey.svg" alt="rightArrowGrey" className="h-3 w-[7px] mt-2" />} */}
                        </div>
                        <div className="border-05p"></div>
                    </button>
                    {show === showList.UnitPrice && <div
                        className="flex flex-col gap-4">

                        {Array(6).fill(0).map((e, i) => {
                            return <>
                            <button key={i} className="h-[27px] max-w-[276px] w-full flex item-center justify-between gap-1 text-left">
                            <div className="h-full w-[137px] text-[17px] text-[#0A0A0A] leading-[27px] tracking-[-0.25%]  ">
                                {i+1} Bed Apt
                            </div>
                            <div className="h-full w- [108px] w-fit flex items-center gap-[6px] web-h-3">
                                <div className="h-full w- [30px] text-[#0A0A0A] ">
                                    AED
                                </div>
                                <div className="h-full w-fit text-right text-[#000000] ">
                                    99,749,000
                                </div>
                            </div>
                            <img src="/icons/rightArrowGrey.svg" alt="" className="h-3 w-[7px] mt-2 ml-1" />
                        </button>

                        <div key={i*100} className="border-05p"></div>
                            </>
                        })}
                    </div>
                    }
                    {/* //   Inventory   */}
                    <button className={`h-[27px] max-w-[276px] w-full flex item-center justify-between gap-3 text-[#0A0A0A]   ${show === showList.Inventory && ' text-[#AD0505]  font-PenumbraSansStd'}`}>
                        <div className={`h-full w-[137px] text-left  ${ show === showList.Inventory ? 'h-2b' : 'web-h-2'}`}>
                            Inventory
                        </div>
                        <div className="h-full w-[40px] flex justify-end items-center gap-[6px]">
                            <div className="h-full w-[205px] text-[19px] text-[#000000] leading-[28px] tracking-[3%]  ">
                                9
                            </div>
                            <img src="/icons/lock-black.svg" alt="lock" className="h-5 w-5 " />
                            <img src="/icons/rightArrowGrey.svg" alt="rightArrowGrey" className="h-3 w-[7px] mt-[2px]" />
                        </div>
                    </button>

                    <div className="border-05p"></div>

                    {/* //   Payment Plans   */}
                    <button onClick={() => { setShow(showList.PaymentPlans) }} className={`h-[27px] max-w-[276px] w-full flex item-center justify-between gap-3 text-[#0A0A0A]   ${show === showList.PaymentPlans && ' text-[#AD0505] font-PenumbraSansStd'}`}>
                        <div className={` h-full w-fit text-left ${ show === showList.PaymentPlans ? 'h-2b' : 'web-h-2'}`}>
                            Payment Plans
                        </div>

                        <img src="/icons/rightArrowGrey.svg" alt="rightArrowGrey" className="h-3 w-[7px] mt-1" />
                    </button>

                    <div className="border-05p"></div>

                    {/* //   Additional Costs   */}
                    <button onClick={() => { setShow(showList.AdditionalCost) }} className="h-[27px] max-w-[276px] w-full flex item-center justify-between gap-3">
                        <div className={`h-full w-full web-h-2 text-[#0A0A0A] text-left   ${show === showList.AdditionalCost ? ' text-[#AD0505] font-PenumbraSansStd h-2b' : 'web-h-2' }`}>
                            Additional Costs 
                        </div>

                        <img src="/icons/rightArrowGrey.svg" alt="rightArrowGrey" className="h-3 w-[7px] mt-1" />
                    </button>

                    <div className="border-05p"></div>

                    <div className="h-[27px] max-w-[276px] w-full flex item-center justify-between gap-3">

                    </div>

                </div>


                {/* // Right Side   */}
                <div className="max-w-[1028px] h-full w-full lg:max-h-[660px] rounded-tr-[16px]  rounded-br-[16px] py-11 px-9 flex gap-6 border-[1px] border-[#E6E6E6] overflow-y-scroll no-scrollbar ">
                    {/* //  Units & price   */}
                    {show === showList.UnitPrice && <div className="max-w-[724px] w-full max-h- [572px] h-full flex flex-col justify-between gap-2 xl:gap-6 ">

                        <div className="h-[13px] w-[264px] flex justify-between font-PenumbraSansStd mx-auto">
                            <button className="text-[13px] leading-[21px] tracking-[3%] text-[#717375]">Option A</button>
                            <button className="text-[13px] leading-[21px] tracking-[3%] text-[#717375]">Option B</button>
                            <button className="text-[13px] leading-[21px] tracking-[3%] text-[#AD0505]">Option C</button>
                        </div>

                        <div className="relative  max- h-[418px] max-xl:h-[250px] lg:min-h-[395px] max-w-[724px] w-full mx-auto" >
                            <Image
                                src='/temp-images/property1.jpeg'
                                alt="property"
                                fill={true}
                                style={{ objectFit: "contain",}}
                            />
                        </div>

                        <div className="xl:max-h-[93px] h-fit max-w-[724px] pr-9 flex-c gap-2">
                            <div className="h-7 w-fit web-h-5 text-[#0A0A0A] ">
                                Disclaimer
                            </div>
                            <div className="h-fit w-fit web-b-3 text-[#717375] ">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.Lorem ipsum dolor sit amet.
                            </div>
                        </div>

                    </div>}
                    {/* //  Units & price   */}
                    {show === showList.UnitPrice && <div className="w-[208px] min-h-[509px] flex flex-col gap-6 h-full">


        {/*<!--                         <div className="w-full min-w-[163px] h-[28px]">
                            <h3 className="web-h-2 text-[#0A0A0A]">2 Bed Apartment B</h3>
                        </div>

                        <div className="w-full h-[300px] flex flex-col gap-3">
                            <div className="w-full h-[27px] flex gap-3 items-center">
                                <img src="\icons-svg\SVG-General\Area_Size.svg" alt="icons" className="h-5 w-5 " />
                                <h3 className="web-b-2 text-[#0A0A0A]">725 SQF</h3> --> */}
                    
                        <div className="w-full min-w-[163px] h-[14px]">
                            <h3 className="web-h-2 text-[#0A0A0A]">2 Bed Apartment B</h3>
                        </div>

                        <div className="w-full h-[300px] flex flex-col gap-3 web-b-2 text-[#0A0A0A]">
                            <div className="w-full h-[27px] flex gap-3 items-center ">
                                <img src="\icons\wide.svg" alt="icons" className="h-5 w-5 " />
                                <h3 className=" ">725 SQF</h3>

                            </div>

                            <div className="w-full h-[27px] flex gap-3 items-center">
                                <img src="\icons-svg\SVG-Amenities-and-Features\Balcony.svg" alt="icons" className="h-5 w-5 " />
                                    <h3 className=" web-b-2 text-[#0A0A0A]">Balcony</h3>
                            </div>
                            <div className="w-full h-[27px] flex gap-3 items-center">
                                <img src="\icons-svg\SVG-Amenities-and-Features\Sea_View.svg" alt="icons" className="h-5 w-5 " />
                                <h3 className="">Sea View</h3>
                            </div>
                            <div className="w-full h-[27px] flex gap-3 items-center">
                                <img src="\icons-svg\SVG-Amenities-and-Features\Bed.svg" alt="icons" className="h-5 w-5 " />
                                <h3 className=" ">1 bedroom</h3>
                            </div>
                            <div className="w-full h-[27px] flex gap-3 items-center">
                                <img src="\icons-svg\SVG-Amenities-and-Features\Bath.svg" alt="icons" className="h-5 w-5 " />
                                <h3 className=" ">1.5 Bathrooms</h3>
                            </div>
                            <div className="w-full h-[27px] flex gap-3 items-center">
                                <img src="\icons-svg\SVG-Amenities-and-Features\Car_parking.svg" alt="icons" className="h-5 w-5 " />
                                <h3 className="">1 Parking</h3>
                            </div>
                            <div className="w-full h-[27px] flex gap-3 items-center">
                                <img src="\icons-svg\SVG-Amenities-and-Features\appliances.svg" alt="icons" className="h-5 w-5 " />
                                <h3 className=" ">Appliances</h3>
                            </div>
                            <div className="w-full h-[27px] flex gap-3 items-center">
                                <img src="\icons-svg\SVG-Amenities-and-Features\Airconditioning.svg" alt="icons" className="h-5 w-5 " />
                                <h3 className=" ">Air Conditioning</h3>

                                </div>



                        </div>

                        <div className="border-05p "></div>

                        <div className="w-full h-[51px] ">

                            <div className="max-w-[177px] w-full h-7 flex justify-between text-[#000000] web-h-0">
                                <h3 className="w-11 ">AED</h3>
                                <h3 className="w-[121px] "> 23,000,999</h3>
                            </div>

                            <div className="max-w-[208px] w-fit h-[23px] text-[15px] text-[#717375] web-b-3 align-bottom">
                                <h4>Excluding taxes and Fees</h4>
                            </div>

                        </div>

                        <button className="w-[208px] h-12 rounded-[60px] bg-gradient-to-r from-[#6A0303] via-[#AD0505] to-[#CE0606] text-[#FFE6E6] text-[18px] leading-[21px] tracking-[10%] text-center font-PenumbraSansStd shadow-[0px_4px_8px_0px_#0000001F]">
                            RESERVE
                        </button>
                    </div>}

                    {/* //  Payment Plans   */}
                    {show === showList.PaymentPlans && <div className="w-full h-full flex flex-col gap-5 mt-2">

                        <div className="w-full max-w -[652px] h- [206px] h-full overflow-hidden flex flex-col gap-3 ">
                        <div className="w-full h-fit flex-c gap-2">
                            <div className="w-full flex justify-between text-[16px] text-[#AD0505] leading-[26px] tracking-[5%] font-PenumbraSansStd align-text-bottom">
                                <h4>Option 1</h4>
                                <h4 className="leading-[27px] tracking-[1%] ">No Discount</h4>
                            </div>
                            <div className="border-05p"></div>
                            </div>


                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>Purchase</h4>
                                <h4>10%</h4>
                            </div>

                            <div className="border-05p border-dotted"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>During Construction</h4>
                                <h4>60%</h4>
                            </div>

                            <div className="border-05p border-dotted"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>Post Handover</h4>
                                <h4>30%</h4>
                            </div>

                            <div className="bg-[#F4F3EF] h-2 w-full"></div>
                        </div>

                        <div className="w-full max-w -[652px] h-[206px] flex flex-col gap-3">
                            <div className="w-full flex justify-between text-[16px] text-[#AD0505] leading-[26px] tracking-[5%] font-PenumbraSansStd pt-1">
                                <h4>Option 1</h4>
                                <h4 className="leading-[27px] tracking-[1%] ">5% Discount</h4>
                            </div>

                            <div className="border-05p"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>Purchase</h4>
                                <h4>20%</h4>
                            </div>

                            <div className="border-05p border-dotted"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>During Construction</h4>
                                <h4>70%</h4>
                            </div>

                            <div className="border-05p border-dotted"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>Post Handover</h4>
                                <h4>10%</h4>
                            </div>

                            <div className="bg-[#F4F3EF] h-2 w-full"></div>
                        </div>

                        <div className="w-full max-w -[652px] h-[206px] flex flex-col gap-3 ">
                            <div className="w-full flex justify-between text-[16px] text-[#AD0505] leading-[26px] tracking-[5%] font-PenumbraSansStd pt-1">
                                <h4>Option 3</h4>
                                <h4 className="leading-[27px] tracking-[1%] ">10% Discount</h4>
                            </div>

                            <div className="border-05p"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>Purchase</h4>
                                <h4>30%</h4>
                            </div>

                            <div className="border-05p border-dotted"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>During Construction</h4>
                                <h4>50%</h4>
                            </div>

                            <div className="border-05p border-dotted"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>Post Handover</h4>
                                <h4>10%</h4>
                            </div>

                            <div className="bg-[#F4F3EF] h-2 w-full"></div>
                        </div>
                    </div>}

                    {/* //  Additional Costs   */}
                    {show === showList.AdditionalCost && <div className="w-full h-full flex flex-col gap-5 mt-2 ">
                        <div className="w-full max-w -[652px] h-[206px] flex flex-col gap-3 ">
                            <div className="w-full flex gap-[6px] text-[16px] text-[#AD0505] leading-[26px] tracking-[5%] font-PenumbraSansStd align-text-bottom pt-1">
                                <h4 className="w-[194px]">Ownership transfer</h4>
                                <img src="/icons/info.svg" alt="info" />
                            </div>

                            <div className="border-05p"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>Dubai Land Department (DLD) Fee</h4>
                                <h4>4*</h4>
                            </div>

                            <div className="border-05p border-dotted"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>DLD Off Plan Admin Fee</h4>
                                <div className="flex ">
                                <h4 className="w-[48px]">AED</h4>
                                <h4 className="w-[64px] text-right">40</h4>
                                </div>
                            </div>

                            <div className="border-05p border-dotted"></div>

                            <div className="w-full h-[23px] flex justify-between text-[15px] leading-[23px] tracking-[0%] text-[#0A0A0A]">
                                <h4>* Percentage of the total property sale price.</h4>
                            </div>

                            <div className="bg-[#F4F3EF] h-2 w-full"></div>
                        </div>

                        <div className="w-full max-w -[652px] h-[206px] flex flex-col gap-3">
                            <div className="w-full flex gap-1 text-[16px] text-[#AD0505] leading-[26px] tracking-[5%] font-PenumbraSansStd pt-1">
                                <h4 className="w-[87px]" >Option 1</h4>
                                <img src="/icons/info.svg" alt="info" />
                            </div>

                            <div className="border-05p"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%] font-SeoulNamsan">
                                <h4>Property Value &lt; AED 500,000</h4>
                                <div className="flex gap">
                                <h4 className="w-[48px]">AED</h4>
                                <h4 className="w-[64px] text-right">2,000</h4>
                                </div>
                            </div>

                            <div className="border-05p border-dotted"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%] font-SeoulNamsan">
                                <h4>Property Value &lt; AED 500,000</h4>
                                <div className="flex gap">
                                <h4 className="w-[48px]">AED</h4>
                                <h4 className="w-[64px] text-right">4,000</h4>
                                </div>
                            </div>

                            <div className="border-05p border-dotted"></div>

                            <div className="w-full h-[23px] flex justify-between text-[15px] leading-[23px] tracking-[0%] text-[#0A0A0A]">
                                <h4>* VAT will be payable on this amount</h4>
                            </div>

                            <div className="bg-[#F4F3EF] h-2 w-full"></div>
                        </div>

                        <div className="w-full max-w -[652px] h-[206px] flex flex-col gap-3 ">
                            <div className="w-full flex gap-2 text-[16px] text-[#AD0505] leading-[26px] tracking-[5%] font-PenumbraSansStd pt-1">
                                <h4 className="max-w-[231px]" >MORTGAGE Registration</h4>
                                <img src="/icons/info.svg" alt="info" />
                            </div>

                            <div className="border-05p"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>Purchase</h4>
                                <h4>30%</h4>
                            </div>

                            <div className="border-05p border-dotted"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>During Construction</h4>
                                <h4>50%</h4>
                            </div>

                            <div className="border-05p border-dotted"></div>

                            <div className="w-full flex justify-between text-[17px] leading-[27px] tracking-[-0.25%]">
                                <h4>Post Handover</h4>
                                <h4>10%</h4>
                            </div>

                            <div className="bg-[#F4F3EF] h-2 w-full"></div>
                        </div>
                    </div>}
                </div>
            </div>
        </div>
    );
};

export default ApartmentListing;
