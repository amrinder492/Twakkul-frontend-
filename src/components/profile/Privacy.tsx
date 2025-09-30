"use client";
import { useState } from "react";
import UploadDocComponent from "@/components/profileForms/privacyAndDocuments/UploadDocComponent";
import SuccessComponent from "@/components/profileForms/privacyAndDocuments/SuccessComponent";

function Privacy({clientSide = false}: {clientSide?: boolean}) {
  const [isUploadCompActive, setIsUploadCompActive] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  function showUploadComp() {
    setIsUploadCompActive(!isUploadCompActive);
  }

  function showSuccessComp() {
    setIsSuccess(!isSuccess);
  }

  function uploadBtn() {
    setIsUploadCompActive(!isUploadCompActive);
    setIsSuccess(!isSuccess);
  }

  return (
    <>
      {/* Privacy component */}
      <div className="flex flex-col border w-full h-auto gap-6 py-10 px-[72px]">
        <div className="flex flex-col w-full gap-2">
          <span className={` font-PenumbraSansStd text-[18px] leading-[21px] tracking-[5%]   ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'}`}>
            Privacy
          </span>
          <div className="border w-full text-[#D8DCE0]"></div>
        </div>
        <div className="flex flex-col h-auto w-full gap-[8px]">
          <div className="flex flex-col w-full h-[235] border border-solid rounded-[4px] pt-[24px] pr-[36px] pb-[24px] gap-[8px] pl-[36px] bg-[#FFFFFF]">
            <span className="w-full h-[30px] font-SeoulNamsan text-[#000000] web-h-2">
              Personal Data
            </span>
            <span className="w-full h-[27px] font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.25%] text-[#717375]">
              Request to download your personal data
            </span>
            <div className="w-full border border-[#D8DCE0]"></div>
            <div className="w-full h-[100px] pt-[12px] gap-[8px]">
              <span className="w-full h-[28px] font-SeoulNamsan web-h-2">
                Format
              </span>
              <div className="flex w-full justify-between h-[52px] gap-[24px]">
                <span className=" h-[27px] font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.25%] text-[#0A0A0A]">
                  Choose the format in which you want to receive your data
                </span>
                <div className="flex w-[324px] h-[52px] gap-[24px]">
                  <button className="appearance-none w-[160px] h-[52px] border border-[#D8DCE0] rounded-[4px] pt-[12px] pr-[24px] pb-[12px] pl-[24px] bg-[#EFEFEF] text-[#0D1215] font-PenumbraSansStd link-1">
                    HTML
                  </button>
                  <button className="appearance-none w-[160px] h-[52px] border border-[#D8DCE0] rounded-[4px] pt-[12px] pr-[24px] pb-[12px] pl-[24px] bg-[#EFEFEF] text-[#0D1215] font-PenumbraSansStd link-1">
                    JSON
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col w-full h-auto gap-2 mt-6">
          <span className={`font-PenumbraSansStd text-[18px] leading-[21px] tracking-[5p]    ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'} `}>
            Your Documents
          </span>
          <div className="border w-full text-[#D8DCE0]"></div>
        </div>
        <div className="w-full h-auto flex flex-col gap-2">
          <div className="w-full h-[68px] border border-[#D8DCE0] rounded-[4px] pt-[20px] pr-[36px] pb-[20px] pl-[36px] bg-[#FFFFFF]">
            <div className="flex w-full h-[28px] gap-[24px]">
              <span className="w-full h-[28px] font-SeoulNamsan web-h-3">
                Government ID
              </span>
              <img
                src="/icons/tick.svg"
                alt="tick"
                className="w-[26px] h-[26px]"
              />
              <img
                src="/icons/edit.svg"
                alt="edit"
                className="w-[24px] h-[24px]"
              />
            </div>
          </div>
          <div className="w-full h-[68px] border border-[#D8DCE0] rounded-[4px] pt-[20px] pr-[36px] pb-[20px] pl-[36px] bg-[#FFFFFF]">
            <div className="flex w-full h-[28px] gap-[24px]">
              <span className="w-full h-[28px] font-SeoulNamsan web-h-3">
                Passport
              </span>
              <img
                src="/icons/upload.svg"
                alt="upload"
                className="w-[26px] h-[26px] hover:cursor-pointer"
                onClick={() => showUploadComp()}
              />
            </div>
          </div>
        </div>

        {/* upload document component */}
        {isUploadCompActive && (
          <div
            className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
            onClick={() => setIsUploadCompActive(false)}
          >
            <UploadDocComponent
              showUploadComp={showUploadComp}
              uploadBtn={uploadBtn}
              clientSide={clientSide}
            />
          </div>
        )}

        {/* upload success component */}
        {isSuccess && (
          <div
            className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
            onClick={() => setIsSuccess(false)}
          >
            <SuccessComponent showSuccessComp={showSuccessComp} clientSide={clientSide}/>
          </div>
        )}
      </div>
    </>
  );
}

export default Privacy;
