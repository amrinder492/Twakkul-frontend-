"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

interface DownNavInterface {
  navItems: { label: string; href: string }[];
  routeList?: string[];
  invertRoutes?: boolean;
}

const DownNavbar: React.FC<DownNavInterface> = ({
  navItems,
  routeList= [],
  invertRoutes = false,
}) => {
  const pathname = usePathname();

  //   if invertRoutes is true navbar will be shown on routeList else will be hidden from routeList

  const shouldRender = invertRoutes
    ? routeList.some((route) => pathname.includes(route)) // Show navbar only on these routes
    : !routeList.some((route) => pathname.includes(route)); // Hide navbar on these routes

  return (
    <>
      {shouldRender && (
        <div className=" sticky top-[108px] z-50">
          {/* // first Part */}
          <div className="w-full bg-[#F4F3EF] border-1p border-t-0 h-10 pt-[14px] px-5 md:px-9 flex gap-1 box-border">
            <div className="h-6 w-[302px] flex gap-6 font-PenumbraSansStd text-[11px] md:text-[13px]  max-md:text-[10px]leading-[21px] tracking-[3%] text-[#717375] uppercase">
              {/* links */}
              {navItems.map((value) => {
                return (
                  <div
                    key={value.label}
                    className={`${
                      pathname.includes(value.href) && "text-[#01407E]"
                    }`}
                  >
                    <Link href={value.href}>{value.label}</Link>
                    {pathname.includes(value.href) && (
                      <div className="h-1 w-full bg-[#0259B0]"></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DownNavbar;
