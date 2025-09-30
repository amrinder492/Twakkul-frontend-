"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const CRMNavbar = () => {
  const pathname = usePathname();

  return (
    <>
      {["crm"].some((route) => pathname.includes(route)) && (
        <div>
          {/* // first Part */}
          <div className="w-full bg-[#F4F3EF] border-1p border-t-0 h-10 pt-[14px] px-5 md:px-9 flex gap-1 box-border">
            <div className="h-6 w-[302px] flex gap-6 font-PenumbraSansStd text-[11px] md:text-[13px]  max-md:text-[10px]leading-[21px] tracking-[3%] text-[#717375] uppercase">
              <div
                className={` ${
                  pathname.includes("leads") && "text-[#01407E] "
                }`}
              >
                <Link href={"/crm/leads"}>Leads</Link>
                {pathname.includes("leads") && (
                  <div className="h-1 w-full bg-[#0259B0]"></div>
                )}
              </div>

              <div
                className={` ${
                  pathname.includes("clients") && "text-[#01407E] "
                }`}
              >
                <Link href={"/crm/clients"}>CLIENTS</Link>
                {pathname.includes("clients") && (
                  <div className="h-1 w-full bg-[#0259B0]"></div>
                )}
              </div>

              <div
                className={` ${
                  pathname.includes("buyers") && "text-[#01407E] "
                }`}
              >
                <Link href={"/crm/buyers"}>Buyers</Link>
                {pathname.includes("buyers") && (
                  <div className="h-1 w-full bg-[#0259B0]"></div>
                )}
              </div>

              <div
                className={` ${
                  pathname.includes("owners") && "text-[#01407E] "
                }`}
              >
                <Link href={"/crm/owners"}>Owners</Link>
                {pathname.includes("owners") && (
                  <div className="h-1 w-full bg-[#0259B0]"></div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CRMNavbar;
