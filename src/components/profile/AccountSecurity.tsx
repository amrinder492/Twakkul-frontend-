"use client";
import { useState } from "react";
import PasswordForm from "@/components/profileForms/accountSecurityForms/PasswordForm";
import DeactivateForm from "@/components/profileForms/accountSecurityForms/DeactivateForm";

function AccountSecurity({clientSide = false}: {clientSide?: boolean}) {
  const [isPasswordFormActive, setisPasswordFormActive] = useState(false);
  const [isdeactivateFormActive, setisDeactivateFormActive] = useState(false);

  function getPasswordForm() {
    setisPasswordFormActive(!isPasswordFormActive);
  }

  function getDeactivateForm() {
    setisDeactivateFormActive(!isdeactivateFormActive);
  }

  const signInHistory = [
    {
      id:1,
      device: "Windows 10",
      browser: "Google Chrome",
      location: "Dubai, UAE",
      date: "16 Aug 2023",
    },
    {
      id:2,
      device: "Windows 10",
      browser: "Google Chrome",
      location: "Dubai, UAE",
      date: "16 Aug 2023",
    },
    {
      id:3,
      device: "Windows 10",
      browser: "Google Chrome",
      location: "Dubai, UAE",
      date: "16 Aug 2023",
    },
    {
      id:4,
      device: "Windows 10",
      browser: "Google Chrome",
      location: "Dubai, UAE",
      date: "16 Aug 2023",
    },
    {
      id:5,
      device: "Windows 10",
      browser: "Google Chrome",
      location: "Dubai, UAE",
      date: "16 Aug 2023",
    },
  ];

  return (
    <>
      {/* Account security component */}
      <div className="flex flex-col border w-full h-auto gap-6 py-10 px-[72px]">
        <div className="flex flex-col w-full gap-2">
          <span className={` w-full font-PenumbraSansStd h-2b  ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'}`}>
            Account Security
          </span>
          <div className="border w-full text-[#D8DCE0]"></div>
        </div>
        <div className="flex flex-col w-full h-auto min-h-[585px] gap-[8px]">
          {/* Password field */}
          {isPasswordFormActive ? (
            <PasswordForm getPasswordForm={getPasswordForm} clientSide={clientSide}/>
          ) : (
            <div className=" flex flex-col border border-[#E6E6E6] w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] bg-[#FFFFFF] rounded-[4px]">
              <div className=" flex flex-col w-full h-[36px] gap-[8px]">
                <div className="h-[28px] w-full flex gap-[12px]">
                  <span className="h-[28px] w-full web-h-3">Password</span>
                  <img
                    src="/icons/edit.svg"
                    alt="edit"
                    className="h-[24px] w-[24px] hover:cursor-pointer"
                    onClick={() => getPasswordForm()}
                  />
                </div>
                <div className="w-full border border-[#D8DCE0]"></div>
              </div>
              <span className="h-[27px] w-full font-SeoulNamsan web-b-2">
                Last Updated 22 March 2024
              </span>
            </div>
          )}

          {/* Deactivate/Delete account field */}
          {isdeactivateFormActive ? (
            <DeactivateForm getDeactivateForm={getDeactivateForm} clientSide={clientSide}/>
          ) : (
            <div className=" flex flex-col border w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px]">
              <div className=" flex flex-col w-full h-[36px] gap-[8px]">
                <div className="h-[28px] w-full flex gap-[12px]">
                  <span className="h-[28px] w-full web-h-3">
                    Deactivate/Delete Account
                  </span>
                  <img
                    src="/icons/edit.svg"
                    alt="edit"
                    className="h-[24px] w-[24px] hover:cursor-pointer"
                    onClick={() => getDeactivateForm()}
                  />
                </div>
                <div className="w-full border border-[#D8DCE0]"></div>
              </div>
              <span className="h-[27px] w-full font-SeoulNamsan web-b-2">
                Deactivate or delete your account
              </span>
            </div>
          )}

          {/* sign in history */}
          <div className="flex flex-col w-full h-auto gap-[20px] rounded-[4px] border border-[#E6E6E6] bg-[#FFFFFF] p-[24px_36px_28px_36px]">
            <div className="flex flex-col w-full h-[36px] gap-[8px]">
              <div className="h-[28px] w-full flex gap-[12px]">
                <span className="h-[28px] w-full web-h-3">
                  Account Sign In History
                </span>
                <img
                  src="/icons/edit.svg"
                  alt="edit"
                  className="h-[24px] w-[24px]"
                />
              </div>
              <div className="w-full border border-[#D8DCE0]"></div>
            </div>

            {signInHistory.map((value) => {
              return (
                <div className="flex justify-between w-full h-[27px]" key={value.id}>
                  <div className="flex h-[27px] gap-[12px]">
                    <img
                      src="/icons/mobile-monitor.svg"
                      alt="mobile-monitor"
                      className="h-[24px] w-[24px]"
                    />
                    <span className="whitespace-nowrap h-[27px] font-SeoulNamsan web-b-2">
                     {value.device}
                    </span>
                  </div>
                  <span className="whitespace-nowrap  h-[27px] font-SeoulNamsan web-b-2">
                    {value.browser}
                  </span>
                  <span className=" whitespace-nowrap h-[27px] font-SeoulNamsan web-b-2">
                    {value.location}
                  </span>
                  <span className="whitespace-nowrap h-[27px] font-SeoulNamsan web-b-2">
                    {value.date}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default AccountSecurity;
