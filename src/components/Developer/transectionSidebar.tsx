"use client";
import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

interface ConfigInterface {
  id: number;
  title: string;
  link: string;
}

const configSideBar: ConfigInterface[] = [
  { id: 1, title: "Sold Units", link: "sold-units" },
  { id: 2, title: "Reserved Units", link: "reserved-units" },
  { id: 3, title: "Available Units", link: "available-units" },
];

function SideBar() {
  const path = usePathname().split("/")[2];

  return (
    <div className="flex flex-col w-full max-w-[324px] h-[704px] gap-[32px] overflow-auto">
      <div className="flex flex-col w-[324px] h-[476px] gap-[16px]">
        <img
          src="/temp-images/property1.jpeg"
          alt="property"
          className="w-[324px] h-[197px] rounded-[3px]"
        />
        <div className="flex flex-col w-[324px] h-[51px]">
          <span className="h-[28px] web-h-2">
            Project Name
          </span>
          <span className="h-[23px] web-b-3 text-[#717375]">
            Community, Emirate, UAE
          </span>
        </div>

        <div className="w-[324px] h-[196px] pt-6 pr-9 pb-6 pl-9 gap-4 border bg-white rounded-md">
          <div className="w-[252px] h-[28px] gap-[24px]">
            <div className="flex flex-col w-[252px] h-[28px] gap-[12px]">
              {configSideBar.map((value) => {
                const isActive = path==value.link;

                return (
                  <React.Fragment key={value.id}>
                    <Link href={`/transactions/${value.link}`}>
                      <div className="flex items-center w-[252px] h-[28px] gap-[12px]">
                        <span className={`w-[233px] h-[28px] ${isActive?"web-h-2 text-[#01407E]":"web-b-2"}`}>
                          {value.title}
                        </span>
                        <img
                          src={`/icons/${isActive?"rightArrowBlue":"rightArrowGrey"}.svg`}
                          alt="rightArrowGrey"
                          className="w-[7px] h-[12px]"
                        />
                      </div>
                    </Link>
                    {value.id <= configSideBar.length -1 && <div className="w-[252px] border border-[#D8DCE0]"></div>}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      {/* <div className="flex justify-center w-[324px] h-[56px] bg-red-500">
        <span className=" font-PenumbraSansStd text-[18px] leading-[21px] text-[#FFE6E6]">
          Add Inventory
        </span>
      </div> */}
    </div>
  );
}

export default SideBar;