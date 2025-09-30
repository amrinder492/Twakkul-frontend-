import Image from "next/image"

const DetailsForAvailableUnitDetails=()=>{
    return(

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
            <div className="flex flex-col w-[472px] h-auto gap-[96px]">
              {/* unit */}
              <div className="flex flex-col w-[472px] h-[273px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[45px] gap-[8px]">
                  <span className="font-PenumbraSansStd text-[18px] text-[#01407E]">
                    Unit
                  </span>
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

              {/* size */}
              <div className="flex flex-col w-[472px] h-[229px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[45px] gap-[8px]">
                  <span className="font-PenumbraSansStd text-[18px] text-[#01407E]">
                    SIZE
                  </span>
                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="flex flex-col w-[472px] h-[164px] gap-[16px]">
                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Internal Area
                    </span>
                    <div className="flex w-[160px] h-[28px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        2596 SQF
                      </span>
                    </div>
                  </div>
                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                
                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      External Area
                    </span>
                    <div className="flex w-[92px] h-[28px] justify-end">
                      <span className=" font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        450 SQF
                      </span>
                    </div>
                  </div>
                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                
                  <div className="flex w-[472px] h-[28px] gap-[6px] justify-between">
                    <span className="w-[306px] h-[27px] font-seoul-namsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                      Total Area
                    </span>
                    <div className="flex w-[92px] h-[28px] justify-end">
                      <span className="font-seoul-namsan font-normal text-[17px] leading-[27px]">
                        3056 SQF
                      </span>
                    </div>
                  </div>
                  <div className="w-[472px] border border-[#D8DCE0]"></div>

                </div>
              </div>

              {/* price */}
              <div className="flex flex-col w-[472px] h-[108px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[45px] gap-[8px]">
                  <span className="font-PenumbraSansStd text-[18px] text-[#01407E]">
                    PRICE
                  </span>
                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="flex flex-col w-[472px] h-[43px] gap-[16px]">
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
                </div>
              </div>

              {/* features and amenities */}
              <div className="flex flex-col w-[472px] h-[408px] gap-[20px]">
                <div className="flex flex-col w-[472px] h-[45px] gap-[8px]">
                  <span className="font-PenumbraSansStd text-[18px] text-[#01407E]">
                    Features and Amenities
                  </span>
                  <div className="w-[472px] border border-[#D8DCE0]"></div>
                </div>

                <div className="w-[472px]h-[339px] gap-[36px]">
                  <div className="flex flex-col w-[472px] h-[339px] gap-[12px]">
                    <div className="flex items-center w-[472px] h-[27px] gap-[12px]">
                      <img
                        src="/icons/balcony.svg"
                        alt="balcony"
                        className="w-[20px] h-[20px]"
                      />
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                        Balconies
                      </span>
                    </div>

                    <div className="flex items-center w-[472px] h-[27px] gap-[12px]">
                      <img
                        src="/icons/city.svg"
                        alt="city"
                        className="w-[20px] h-[20px]"
                      />
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                        Views of Dubai City
                      </span>
                    </div>

                    <div className="flex items-center w-[472px] h-[27px] gap-[12px]">
                      <img
                        src="/icons/waterWaves.svg"
                        alt="waterWaves"
                        className="w-[20px] h-[20px]"
                      />
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                        View of Dubai Canal
                      </span>
                    </div>

                    <div className="flex items-center w-[472px] h-[27px] gap-[12px]">
                      <img
                        src="/icons/smart-house.svg"
                        alt="smart-house"
                        className="w-[20px] h-[20px]"
                      />
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                        Smart Home
                      </span>
                    </div>

                    <div className="flex items-center w-[472px] h-[27px] gap-[12px]">
                      <img
                        src="/icons/smart-door.svg"
                        alt="smart-door"
                        className="w-[20px] h-[20px]"
                      />
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                        Smart Access
                      </span>
                    </div>

                    <div className="flex items-center w-[472px] h-[27px] gap-[12px]">
                      <img
                        src="/icons/snow-flake.svg"
                        alt="snow-flake"
                        className="w-[20px] h-[20px]"
                      />
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                        Air Conditioning
                      </span>
                    </div>

                    <div className="flex items-center w-[472px] h-[27px] gap-[12px]">
                      <img
                        src="/icons/electrical-appliences.svg"
                        alt="appliences"
                        className="w-[20px] h-[20px]"
                      />
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                        Kitchen Appliances
                      </span>
                    </div>

                    <div className="flex items-center w-[472px] h-[27px] gap-[12px]">
                      <img
                        src="/icons/wardrobe.svg"
                        alt="wardrobe"
                        className="w-[20px] h-[20px]"
                      />
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                        Built-In Wardrobes
                      </span>
                    </div>

                    <div className="flex items-center w-[472px] h-[27px] gap-[12px]">
                      <img
                        src="/icons/swimming.svg"
                        alt="swimming"
                        className="w-[20px] h-[20px]"
                      />
                      <span className="font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom">
                        Private Pool
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-[472px] h-[552px] gap-[20px]">
              <div className="flex flex-col w-[472px] h-[45px] gap-[8px]">
                <span className="font-PenumbraSansStd text-[18px] text-[#01407E]">
                  Floor Plan
                </span>
                <div className="w-[472px] border border-[#D8DCE0]"></div>
              </div>

              <div className="w-[472px] h-[487px] rounded-[4px] p-[24px] gap-[10px] bg-[#F4F3EF]">
                <img src="/temp-images/dcl.jpeg" alt="map"  className="w-[424px] h-[439px]"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
}

export default DetailsForAvailableUnitDetails;