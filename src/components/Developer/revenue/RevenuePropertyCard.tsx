import Image from "next/image";
import Link from "next/link";
import React from "react";

const RevenuePropertyCard = () => {
  return (
    <Link
      href={"/revenue/properties/income-statement"}
      className="max-w-[364px] min-w-[352px] pb-6 flex-c gap-5 w-full h-auto min-h-[393px] bg-white border border-[#E6E6E6] shadow-[0px_0px_18px_0px_#00000014] overflow-hidden"
    >
      <div className="relative">
        <div className="relative w-full h-[224px] ">
          <Image
            src="/temp-images/property1.jpeg"
            alt=""
            fill
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="absolute top-5 left-5 w-[80px] h-9 pt-2 pl-1 bg-[#ffffff50] rounded-[18px] text-[12px] leading-[21px] tracking-[3%] text-00 text-center">
          <h3 className="link-1 text-00">Selling</h3>
        </div>
      </div>

      {/* // Details Container  */}
      <div className="w-full px-6 flex-c gap-4">
        <div className="w-full gap-5 flex-c justify-between ">
          <div className="w-full h-12 flex items-center justify-between">
            <div className="h-12 w-full flex items-center gap-3">
              <img
                src="/temp-images/property1.jpeg"
                alt="logo"
                className="h-10 w-full max-w-16"
              />
              <div className="h-12 w-full ">
                <h4 className="md:text-[19px] text-[17px] leading-[28px] tracking-[3%] text-00">
                  Project Name
                </h4>
                <h5 className="md:text-[15px] text-[14px] leading-[23px] tracking-[0%] text-[#717375] -mt-1">
                  Community, City, UAE
                </h5>
              </div>
            </div>
            <img src="/icons/rightArrowGrey.svg" alt="icon" />
          </div>

          <div className="w-full border-05p"></div>
        </div>

        <div className="w-full flex justify-between items-center">
          <div className="min-h-11 items-center w-10 flex-c gap-2 ">
            <h4 className="web-h-3 text-0a ">100%</h4>
            <h5 className="link-2 text-[#717375] -mt-2">GPM</h5>
          </div>
          <div className="h-[34px] w-0 border-05p my-auto"></div>
          <div className="min-h-11 items-center w-10 flex-c gap-2 ">
            <h4 className="web-h-3 text-0a ">100%</h4>
            <h5 className="link-2 text-[#717375] -mt-2">GPM</h5>
          </div>
          <div className="h-[34px] w-0 border-05p my-auto"></div>
          <div className="min-h-11 items-center w-10 flex-c gap-2 ">
            <h4 className="web-h-3 text-0a ">100%</h4>
            <h5 className="link-2 text-[#717375] -mt-2">GPM</h5>
          </div>
          <div className="h-[34px] w-0 border-05p my-auto"></div>
          <div className="min-h-11 items-center w-10 flex-c gap-2 ">
            <h4 className="web-h-3 text-0a ">100%</h4>
            <h5 className="link-2 text-[#717375] -mt-2">GPM</h5>
          </div>
          <div className="h-[34px] w-0 border-05p my-auto"></div>
          <div className="min-h-11 items-center w-10 flex-c gap-2 ">
            <h4 className="web-h-3 text-0a ">100%</h4>
            <h5 className="link-2 text-[#717375] -mt-2">GPM</h5>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RevenuePropertyCard;
