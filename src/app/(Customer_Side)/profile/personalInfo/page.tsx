"use client";
import { useState } from "react";
import NameFormComponent from "@/components/profileForms/personalInformationForms/NameFormComponent";
import AddressFormComponent from "@/components/profileForms/personalInformationForms/AddressFormComponent";
import EmailForm from "@/components/profileForms/personalInformationForms/EmailForm";
import PhoneForm from "@/components/profileForms/personalInformationForms/PhoneForm";
import EmailOtpComponent from "@/components/profileForms/personalInformationForms/EmailOtpComponent";
import PhoneOtpComponent from "@/components/profileForms/personalInformationForms/PhoneOtpComponent";
import IdFormComponent from "@/components/profileForms/personalInformationForms/IdFormComponent";

type FormType = "name" | "address" | "email" | "phone" | "id" |null;

const PersonalInfoComponent = () => {
  const [activeForm, setActiveForm] = useState<FormType>(null);
  const [emailOtp, setEmailOtp] = useState<boolean>(false);
  const [phoneOtp, setPhoneOtp] = useState<boolean>(false);

  const toggleForm = (formName: FormType) => {
    setActiveForm((prev) => (prev === formName ? null : formName));
  };

  const emailOtpClick = () => {
    setEmailOtp(!emailOtp);
  };

  const phoneOtpClick = () => {
    setPhoneOtp(!phoneOtp);
  };

  return (
    <>
      {/* personal info component */}
      <div className="flex flex-col border w-full h-auto gap-6 py-10 px-[72px]">
        <div className="flex flex-col w-full gap-[8px]">
          <span className="h-2b text-[#AD0505]">Personal Information</span>
          <div className="border w-full text-[#D8DCE0]"></div>
        </div>

        <div className="flex flex-col w-full h-auto gap-2">
          {/* Name */}
          {activeForm === "name" ? (
            <NameFormComponent setNameForm={() => toggleForm("name")} />
          ) : (
            <div className="flex flex-col border w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px]">
              <div className="flex flex-col w-full h-[36px] gap-[8px]">
                <div className="h-[28px] w-full flex justify-between gap-[12px]">
                  <span className="web-h-3">Full Name</span>
                  <img
                    src="/icons/edit.svg"
                    alt="edit"
                    className="h-[24px] w-[24px] hover:cursor-pointer"
                    onClick={() => toggleForm("name")}
                  />
                </div>
                <div className="w-full border border-[#D8DCE0]"></div>
              </div>
              <span className="h-[27px] w-full font-SeoulNamsan web-b-2">
                Samuel Jackson
              </span>
            </div>
          )}

          {/* Address */}
          {activeForm === "address" ? (
            <AddressFormComponent
              setAddressForm={() => toggleForm("address")}
            />
          ) : (
            <div className="flex flex-col border w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px]">
              <div className="flex flex-col w-full h-[36px] gap-[8px]">
                <div className="h-[28px] w-full flex justify-between gap-[12px]">
                  <span className="web-h-3">Address</span>
                  <img
                    src="/icons/edit.svg"
                    alt="edit"
                    className="h-[24px] w-[24px] hover:cursor-pointer"
                    onClick={() => toggleForm("address")}
                  />
                </div>
                <div className="w-full border border-[#D8DCE0]"></div>
              </div>
              <span className="h-[27px] w-full font-SeoulNamsan web-b-2">
                2202 La Plage Tower, Dubai, UAE
              </span>
            </div>
          )}

          {/* Email */}
          {activeForm === "email" ? (
            <EmailForm
              setEmailForm={() => toggleForm("email")}
              emailOtpClick={emailOtpClick}
            />
          ) : (
            <div className="flex flex-col border w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px]">
              <div className="flex flex-col w-full h-[36px] gap-[8px]">
                <div className="h-[28px] justify-between w-full flex gap-[12px]">
                  <span className="web-h-3">Email</span>
                  <img
                    src="/icons/edit.svg"
                    alt="edit"
                    className="h-[24px] w-[24px] hover:cursor-pointer"
                    onClick={() => toggleForm("email")}
                  />
                </div>
                <div className="w-full border border-[#D8DCE0]"></div>
              </div>
              <span className="h-[27px] w-full font-SeoulNamsan web-b-2">
                s**********@gmail.com
              </span>
            </div>
          )}

          {/* Phone */}
          {activeForm === "phone" ? (
            <PhoneForm
              setPhoneForm={() => toggleForm("phone")}
              phoneOtpClick={phoneOtpClick}
            />
          ) : (
            <div className="flex flex-col border w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px]">
              <div className="flex flex-col w-full h-[36px] gap-[8px]">
                <div className="h-[28px] w-full flex justify-between gap-[12px]">
                  <span className="web-h-3">Phone Number</span>
                  <img
                    src="/icons/edit.svg"
                    alt="edit"
                    className="h-[24px] w-[24px] hover:cursor-pointer"
                    onClick={() => toggleForm("phone")}
                  />
                </div>
                <div className="w-full border border-[#D8DCE0]"></div>
              </div>
              <span className="h-[27px] w-full font-SeoulNamsan web-b-2">
                +971 ** *****43
              </span>
            </div>
          )}

          {/* ID Card */}
          {activeForm === "id" ? (
            <IdFormComponent setIdForm={() => toggleForm("id")} />
          ) : (
            <div className="flex flex-col border w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px]">
              <div className="flex flex-col w-full h-[36px] gap-[8px]">
                <div className="h-[28px] w-full flex justify-between gap-[12px]">
                  <span className="web-h-3">Identification Document</span>
                  <img
                    src="/icons/edit.svg"
                    alt="edit"
                    className="h-[24px] w-[24px]"
                     onClick={() => toggleForm("id")}
                  />
                </div>
                <div className="w-full border border-[#D8DCE0]"></div>
              </div>
              <span className="h-[27px] w-full font-SeoulNamsan web-b-2">
                Government ID Card
              </span>
            </div>
          )}
        </div>
      </div>

      {/* email otp component */}
      {emailOtp && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setEmailOtp(false)}
        >
          <EmailOtpComponent emailOtpClick={emailOtpClick} />
        </div>
      )}

      {/* phone otp component */}
      {phoneOtp && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setPhoneOtp(false)}
        >
          <PhoneOtpComponent phoneOtpClick={phoneOtpClick} />
        </div>
      )}
    </>
  );
};

export default PersonalInfoComponent;
