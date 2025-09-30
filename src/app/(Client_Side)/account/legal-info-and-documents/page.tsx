"use client";

import React from "react";
import { useForm } from "react-hook-form";

type LegalFormInputs = {
  tradeLicense: FileList;
  reraApproval: FileList;
  vatCertificate: FileList;
  taxNumber: FileList;
};

const Page = () => {
  const {
    register,
    handleSubmit,
    watch,
    // formState: { errors },
  } = useForm<LegalFormInputs>();

  const tradeFile = watch("tradeLicense");
  const reraFile = watch("reraApproval");
  const vatFile = watch("vatCertificate");
  const taxFile = watch("taxNumber");

  const onSubmit = (data: LegalFormInputs) => {
    console.log("Form Data:", data);
  };
  const info = [
    { label: "Trade License Number", placeholder: "12456789" },
    { label: "Issuing Authority", placeholder: "Dubai Economic Dept DED" },
    { label: "Trade License Expiry", placeholder: "www.company.com" },
    { label: "RERA Approval Number", placeholder: "123456789" },
    { label: "VAT Number", placeholder: "123456789" },
    { label: "Tax Number", placeholder: "123456789" },
  ];
  return (
    <div className="bg-[#F4F3EF] w-full border-1p px-5 sm:px-10 lg:px-[72px] py-4 sm:py-8 lg:py-12 lg:pt-10 flex-c gap-6 ">
      <div className="flex-c w-full h-fit gap-2 ">
        <span className="h-2b text-[#01407E]">legal Information</span>
        <div className="border-05p w-full"></div>
      </div>

      <div className="w-full flex-c gap-2">
        {info.map((e, i) => {
          return (
            <div
              key={i}
              className="flex-c border w-full h-[123px] gap-4 p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px] md:h-auto max-md:p-[20px_24px_16px_24px] md:gap-3"
            >
              <div className="flex flex-col w-full justify-between h-[36px] gap-[8px] md:h-auto md:gap-[6px]">
                <div className="h-[28px] w-full flex justify-between gap-[12px] hover:cursor-pointer md:h-auto md:gap-[8px]">
                  <span className="web-h-3">{e.label}</span>
                  <img
                    src="/icons/edit.svg"
                    alt="edit"
                    className="h-[24px] w-[24px] md:h-[20px] md:w-[20px]"
                  />
                </div>
                <div className="w-full border-05p"></div>
              </div>
              <span className="h-[27px] w-full font-SeoulNamsan">
                {e.placeholder}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex-c w-full gap-2 mt-4">
        <span className="h-2b text-[#01407E]">Legal Documents</span>
        <div className="border-05p w-full"></div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="w-full flex-c gap-3 md:gap-4">
          <div className="w-full flex-c gap-2">
            <div className="h-[68px] w-full flex justify-between items-center gap-[12px] cursor-pointer px-9 bg-white rounded-[4px] border border-gray-300">
              <span className="web-h-3">Trade License</span>
              <div className="w-fit flex gap-6 items-center">
                <label className="cursor-pointer relative flex gap-6">
                  <input
                    type="file"
                    {...register("tradeLicense")}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  {!tradeFile || tradeFile.length === 0 ? (
                    <img
                      src="/icons/upload.svg"
                      alt="Upload"
                      className="h-[24px] w-[24px]"
                    />
                  ) : (
                    <>
                      <img
                        src="/icons/edit.svg"
                        alt="Edit"
                        className="h-[24px] w-[24px]"
                      />
                      <img
                        src="/icons/tick.svg"
                        alt="Tick"
                        className="h-[26px] w-[26px]"
                      />
                    </>
                  )}
                </label>
              </div>
            </div>

            {/* <div className="h-[68px] w-full flex justify-between items-center gap-[12px] cursor-pointer px-9 bg-white rounded-[4px] border-1p ">
          <span className="web-h-3">Trade License</span>
          <div className="w-fit flex gap-6">
            <img
              src="/icons/tick.svg"
              alt="edit"
              className="h-[26px] w-[26px] "
            />
            <img
              src="/icons/edit.svg"
              alt="edit"
              className="h-[24px] w-[24px] "
            />
          </div>
        </div> */}

            <div className="h-[68px] w-full flex justify-between items-center gap-[12px] cursor-pointer px-9 bg-white rounded-[4px] border-1p ">
              <span className="web-h-3">RERA Approval</span>
              <div className="w-fit flex gap-6">
                <label className="cursor-pointer relative flex gap-6">
                  <input
                    type="file"
                    {...register("reraApproval")}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  {!reraFile || reraFile.length === 0 ? (
                    <img
                      src="/icons/upload.svg"
                      alt="Upload"
                      className="h-[24px] w-[24px]"
                    />
                  ) : (
                    <>
                      <img
                        src="/icons/edit.svg"
                        alt="Edit"
                        className="h-[24px] w-[24px]"
                      />
                      <img
                        src="/icons/tick.svg"
                        alt="Tick"
                        className="h-[26px] w-[26px]"
                      />
                    </>
                  )}
                </label>
              </div>
            </div>

            <div className="h-[68px] w-full flex justify-between items-center gap-[12px] cursor-pointer px-9 bg-white rounded-[4px] border-1p ">
              <span className="web-h-3">VAT Certificate</span>
              <div className="w-fit flex gap-6">
              <label className="cursor-pointer relative flex gap-6">
                  <input
                    type="file"
                    {...register("vatCertificate")}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  {!vatFile || vatFile.length === 0 ? (
                    <img
                      src="/icons/upload.svg"
                      alt="Upload"
                      className="h-[24px] w-[24px]"
                    />
                  ) : (
                    <>
                      <img
                        src="/icons/edit.svg"
                        alt="Edit"
                        className="h-[24px] w-[24px]"
                      />
                      <img
                        src="/icons/tick.svg"
                        alt="Tick"
                        className="h-[26px] w-[26px]"
                      />
                    </>
                  )}
                </label>
              </div>
            </div>
            <div className="h-[68px] w-full flex justify-between items-center gap-[12px] cursor-pointer px-9 bg-white rounded-[4px] border-1p ">
              <span className="web-h-3">Tax Certificate</span>
              <div className="w-fit flex gap-6">
              <label className="cursor-pointer relative flex gap-6">
                  <input
                    type="file"
                    {...register("taxNumber")}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  {!taxFile || taxFile.length === 0 ? (
                    <img
                      src="/icons/upload.svg"
                      alt="Upload"
                      className="h-[24px] w-[24px]"
                    />
                  ) : (
                    <>
                      <img
                        src="/icons/edit.svg"
                        alt="Edit"
                        className="h-[24px] w-[24px]"
                      />
                      <img
                        src="/icons/tick.svg"
                        alt="Tick"
                        className="h-[26px] w-[26px]"
                      />
                    </>
                  )}
                </label>
              </div>
            </div>
          </div>

          <button type="submit" className="w-full h-12 rounded-lg p-1 bg-main-blue text-center shadow-[0px_4px_8px_0px_#0000001F] h-2b  text-[#FFE6E6] !font-PenumbraSansStd">
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default Page;
