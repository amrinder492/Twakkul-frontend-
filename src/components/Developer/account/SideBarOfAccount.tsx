"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import axios from "axios";
import { BACKEND_URL_V1 } from "@/lib/constants";
import { toast } from "react-toastify";

interface configInterface {
  link: string;
  title: string;
  blackimageSrc: string;
  blueImageSrc: string;
}

const config: configInterface[] = [
  {
    link: "company-information",
    title: "Company Information",
    blueImageSrc: "/icons/personalInfoBlue.svg",
    blackimageSrc: "/icons/personalInfoBlack.svg",
  },
  {
    link: "legal-info-and-documents",
    title: "Legal Info and Documents",
    blueImageSrc: "/icons/legalDocBlue.svg",
    blackimageSrc: "/icons/legalDoc.svg",
  },
  {
    link: "portfolio",
    title: "Portfolio",
    blueImageSrc: "/icons/PortfolioImageBlue.svg",
    blackimageSrc: "/icons/PortfolioImage.svg",
  },
  {
    link: "users-and-roles",
    title: "Users and Roles",
    blueImageSrc: "/icons/userandRolesBlue.svg",
    blackimageSrc: "/icons/userandRoles.svg",
  },
  {
    link: "templates",
    title: "Templates",
    blueImageSrc: "/icons/templatesBlue.svg",
    blackimageSrc: "/icons/templates.svg",
  },
  {
    blueImageSrc: "/icons/creditBlue.svg",
    blackimageSrc: "/icons/creditBlack.svg",
    title: "Credits",
    link: "credits",
  },
  {
    blueImageSrc: "/icons/walletBlue.svg",
    blackimageSrc: "/icons/walletBlack.svg",
    title: "Payment and Billing",
    link: "payment",
  },
  {
    blueImageSrc: "/icons/folderBlue.svg",
    blackimageSrc: "/icons/folder.svg",
    title: "Privacy And Documents",
    link: "privacyAndDocuments",
  },
  {
    blueImageSrc: "/icons/securityBlue.svg",
    blackimageSrc: "/icons/securityBlack.svg",
    title: "Account Security",
    link: "accountSecurity",
  },
  {
    blueImageSrc: "/icons/settingsBlue.svg",
    blackimageSrc: "/icons/settingsBlack.svg",
    title: "Settings",
    link: "settings",
  },
  {
    blueImageSrc: "/icons/helpBlue.svg",
    blackimageSrc: "/icons/help.svg",
    title: "Help Center",
    link: "help-center/faqs",
  },
  {
    blueImageSrc: "/icons/bookBlue.svg",
    blackimageSrc: "/icons/book.svg",
    title: "Terms of Use",
    link: "termsOfUse",
  },
  {
    blueImageSrc: "/icons/bookBlue.svg",
    blackimageSrc: "/icons/book.svg",
    title: "Privacy Policy",
    link: "privacyPolicy",
  },
  // {
  //   blueImageSrc: "/icons/signout.svg",
  //   blackimageSrc: "/icons/signout.svg",
  //   title: "Sign Out",
  //   link: "sign-out",
  // },
];

const SideBarOfAccount = () => {
  const pathName = usePathname();
  const router = useRouter()

  const handleSignOut = async () => {
    const user = JSON.parse(localStorage?.getItem('user') as string) 
    console.log('session_id', user.session_id)
    const res = await axios.post(`${BACKEND_URL_V1}/users/logout`, user.session_id)
    if(res.status === 200) {
      toast.success('successfully logout')      
      router.push('/');
    }
  }

  return (
    <div className="max-md:hidden max-w-[280px] lg:max-w-[360px] w-full max-h-screen no-scrollbar h-full overflow-auto flex-c gap-8 bg-[#F4F3EF]">
      {/* image section */}
      <div className="relative w-full h-[254px]">
        <div className="relative w-full h-[222px]">
          <Image src="/temp-images/dcl.jpeg" fill alt="temp-Image" />
        </div>
        <div className="relative w-[104px] h-[104px] mx-auto -top-[25%] border-[4px] mb-1 rounded-full overflow-hidden">
          <Image
            src="/temp-images/dcl.jpeg"
            alt="temp-Image"
            fill
            className=" object-cover"
          />
        </div>
      </div>

      {/* User details */}
      <div className="flex flex-col gap-4 w-full h-fit pt-[5px]">
        <span className="max-w-[360px] w-fit mx-auto heading-1 text-00 text-center">
          Samuel Jackson
        </span>
        <span className="max-w-[360px] w-fit mx-auto h-2b text-center text-[#856735]">
          Investor
        </span>
      </div>

      {/* Sections */}
      <div className="flex flex-col w-full h-full gap-4 pt-4 pr-6 pl-9">
        {/* <div className=" w-[300px] border border-[#D8DCE0]"></div> */}
        {/* Personal info button */}
        {config.map((value, index) => {
          const isActive =
            value.link === "help-center/faqs"
              ? pathName.includes(`help-center`)
              : pathName.includes(`${value.link}`);
          return (
            <React.Fragment key={index * 100}>
              <Link key={index} href={`/account/${value.link}`}>
                <div className="flex justify-between items-center w-full h-fit min-h-[27px] gap-3 cursor-pointer">
                  <div className="w-fit flex gap-3">
                    <img
                      src={
                        isActive
                          ? `${value.blueImageSrc}`
                          : `${value.blackimageSrc}`
                      }
                      alt="info logo"
                      className="h-6 w-6 "
                    />

                    <h4
                      className={`min-h-[27px] h-fit w-fit web-b-2 capitalize  ${
                        isActive ? " text-[#01407E]" : " text-0a "
                      }`}
                    >
                      {value.title}
                    </h4>
                  </div>

                  <img
                    src={
                      isActive
                        ? "/icons/rightArrowBlue.svg"
                        : "/icons/rightArrowGrey.svg"
                    }
                    alt="right arrow"
                    className="h-[12px] w-[7px]"
                  />
                </div>
              </Link>
              <div
                key={index + 100}
                className="w-[300px] gap-[16px] pr-[24px] pl-[36px] border border-[1px]-[#D8DCE0]"
              ></div>
            </React.Fragment>
          );
        })}
        <button onClick={()=> handleSignOut()}>
          <div className="flex justify-between items-center w-full h-fit min-h-[27px] gap-3 cursor-pointer">
            <div className="w-fit flex gap-3">
              <img
                src="/icons/signout.svg"
                alt="info logo"
                className="h-6 w-6 "
              />

              <h4 className={`min-h-[27px] h-fit w-fit web-b-2 capitalize`}>
                {/* {value.title} */}
                Sign Out
              </h4>
            </div>

            <img
              src="/icons/rightArrowGrey.svg"
              alt="right arrow"
              className="h-[12px] w-[7px]"
            />
          </div>
        </button>
      </div>
    </div>
  );
};

export default SideBarOfAccount;
