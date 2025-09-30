"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BACKEND_URL_V1 } from "@/lib/constants";
import axios from "axios";
import { toast } from "react-toastify";

interface configInterface {
  id: number;
  blackimageSrc: string;
  redimageSrc: string;
  imageAlt: string;
  title: string;
  blackiconSrc: string;
  rediconSrc: string;
  iconAlt: string;
  link: string;
}

const config: configInterface[] = [
  {
    id: 1,
    redimageSrc: "/icons/personalInfoRed.svg",
    blackimageSrc: "/icons/personalInfoBlack.svg",
    imageAlt: "info logo",
    title: "Personal Information",
    blackiconSrc: "/icons/rightArrowGrey.svg",
    rediconSrc: "/icons/rightArrow.svg",
    iconAlt: "right arrow",
    link: "personalInfo",
  },
  {
    id: 2,
    redimageSrc: "/icons/securityRed.svg",
    blackimageSrc: "/icons/securityBlack.svg",
    imageAlt: "info logo",
    title: "Account Security",
    rediconSrc: "/icons/rightArrow.svg",
    blackiconSrc: "/icons/rightArrowGrey.svg",
    iconAlt: "right arrow",
    link: "accountSecurity",
  },
  {
    id: 3,
    redimageSrc: "/icons/creditRed.svg",
    blackimageSrc: "/icons/creditBlack.svg",
    imageAlt: "info logo",
    title: "Credits",
    rediconSrc: "/icons/rightArrow.svg",
    blackiconSrc: "/icons/rightArrowGrey.svg",
    iconAlt: "right arrow",
    link: "credits",
  },
  {
    id: 4,
    redimageSrc: "/icons/walletRed.svg",
    blackimageSrc: "/icons/walletBlack.svg",
    imageAlt: "wallet logo",
    title: "Payment and Billing",
    rediconSrc: "/icons/rightArrow.svg",
    blackiconSrc: "/icons/rightArrowGrey.svg",
    iconAlt: "right arrow",
    link: "payment",
  },
  {
    id: 5,
    redimageSrc: "/icons/settingsRed.svg",
    blackimageSrc: "/icons/settingsBlack.svg",
    imageAlt: "settings logo",
    title: "Settings",
    rediconSrc: "/icons/rightArrow.svg",
    blackiconSrc: "/icons/rightArrowGrey.svg",
    iconAlt: "right arrow",
    link: "settings",
  },
  {
    id: 6,
    redimageSrc: "/icons/folderRed.svg",
    blackimageSrc: "/icons/folder.svg",
    imageAlt: "folder logo",
    title: "Privacy And Documents",
    rediconSrc: "/icons/rightArrow.svg",
    blackiconSrc: "/icons/rightArrowGrey.svg",
    iconAlt: "right arrow",
    link: "privacyAndDocuments",
  },
  {
    id: 7,
    redimageSrc: "/icons/messageRed.svg",
    blackimageSrc: "/icons/help.svg",
    imageAlt: "help logo",
    title: "Help Center",
    rediconSrc: "/icons/rightArrow.svg",
    blackiconSrc: "/icons/rightArrowGrey.svg",
    iconAlt: "right arrow",
    link: "help/faqs",
  },
  {
    id: 8,
    redimageSrc: "/icons/bookRed.svg",
    blackimageSrc: "/icons/book.svg",
    imageAlt: "info logo",
    title: "Terms of Use",
    rediconSrc: "/icons/rightArrow.svg",
    blackiconSrc: "/icons/rightArrowGrey.svg",
    iconAlt: "right arrow",
    link: "termsOfUse",
  },
  {
    id: 9,
    redimageSrc: "/icons/bookRed.svg",
    blackimageSrc: "/icons/book.svg",
    imageAlt: "info logo",
    title: "Privacy Policy",
    rediconSrc: "/icons/rightArrow.svg",
    blackiconSrc: "/icons/rightArrowGrey.svg",
    iconAlt: "right arrow",
    link: "privacyPolicy",
  },
  // {
  //   id: 10,
  //   redimageSrc: "/icons/signout.svg",
  //   blackimageSrc: "/icons/signout.svg",
  //   imageAlt: "info logo",
  //   title: "Sign Out",
  //   rediconSrc: "/icons/rightArrow.svg",
  //   blackiconSrc: "/icons/rightArrowGrey.svg",
  //   iconAlt: "right arrow",
  //   link: "personalInfo",
  // },
];

const SideBarOfProfile = () => {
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
    <div className="flex flex-col w-[360px] max-h-screen overflow-auto gap-8 bg-[#F8F8F8] no-scrollbar">
      {/* image section */}
      <div className="relative w-[360px] h-[254px]">
        <div className="w-full h-[222px] overflow-hidden">
        <Image
          src="/temp-images/dcl.jpeg"
          width={360}
          height={222}
          alt="temp-Image"
          className=" object-cover"
        />
        </div>
        
        <div className="w-[104px] h-[104px] absolute top-[150px] left-[128px] border-[4px] rounded-full overflow-hidden">
          <Image
            src="/temp-images/dcl.jpeg"
            alt="temp-Image"
            fill
            className=" object-cover"
          />
        </div>
      </div>
      {/* User details */}
      <div className="flex flex-col gap-4 w-[360px] mt-7">
        <span className="w-[360px] heading-1 text-center ">
          Samuel Jackson
        </span>
        <span className="w-[360px] text-[18px] text-center font-custom h-2b text-[#856735]">
          Investor
        </span>
      </div>
      {/* Sections */}
      <div className="flex flex-col w-[360px] h-[830px] gap-[16px] pr-[24px] pl-[36px] py-4">
        {/* <div className=" w-[300px] border border-[#D8DCE0]"></div> */}
        {/* Personal info button */}
        {config.map((value) => {
          const isActive = pathName.includes(`${value.link}`)&&value.id!==10
          return (
            <React.Fragment key={value.id}>
              <Link href={`/profile/${value.link}`}>
                <div
                  key={value.id}
                  className="flex items-center w-[300px] h-[27px] gap-[12px] hover:cursor-pointer"
                >
                  <Image
                    src={
                      isActive
                        ? `${value.redimageSrc}`
                        : `${value.blackimageSrc}`
                    }
                    alt="info logo"
                    width={500}
                    height={500}
                    className="h-[24px] w-[24px]"
                  />
                  <span
                    className={`h-[27px] w-[245px] web-b-2 ${
                      isActive ? "text-[#AD0505]" : "text-black"
                    }`}
                  >
                    {value.title}
                  </span>
                  <Image
                    src={
                      isActive
                        ? `${value.rediconSrc}`
                        : `${value.blackiconSrc}`
                    }
                    alt="right arrow"
                    height={12}
                    width={7}
                    className="h-[12px] w-[7px]"
                  />
                </div>
              </Link>
              <div className="w-[300px] gap-[16px] pr-[24px] pl-[36px] border border-[1px]-[#D8DCE0]"></div>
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

export default SideBarOfProfile
