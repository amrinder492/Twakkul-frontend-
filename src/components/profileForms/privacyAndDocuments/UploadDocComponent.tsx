export default function UploadDocComponent({
  showUploadComp,
  uploadBtn,
  clientSide = false,
}: {
  showUploadComp: () => void;
  uploadBtn: () => void;
  clientSide?: boolean;
}) {
  return (
    <div
      className="absolute w-[440px] h-[280px] top-[224px] left-[600px] rounded-[8px] p-[4px] border border-[#D8DCE0] bg-white shadow-[0px_0px_18px_0px_#00000014]"
      onClick={(e) => e.stopPropagation()}
    >
      <div className=" w-[432px] h-[266px] pt-[12px] px-[12px]">
        <div className="flex justify-end w-[408px] h-[12px]">
          <img
            src="/icons/cancel.svg"
            alt="cancel"
            className="w-[12px] h-[12px] hover:cursor-pointer"
            onClick={() => showUploadComp()}
          />
        </div>
        <div className="flex flex-col w-[408px] h-[242px] gap-[24px] px-[12px] pb-[24px]">
          <div className=" flex flex-col w-[384px] h-[28px] gap-[12px]">
            <span
              className={`font-PenumbraSansStd font-normal text-[18px] leading-[21px] tracking-[5%] ${
                clientSide ? "text-[#01407E]" : "text-[#AD0505]"
              }  align-bottom`}
            >
              Add Document
            </span>
            <div className="w-[384px] border border-[#D8DCE0]"></div>
          </div>
          <div className="w-[384px] h-[94px] gap-[8px]">
            <span className="w-[384px] h-[27px] font-seoul font-[400] text-[17px] leading-[27px] tracking-[-0.25%] align-bottom">
              Type the name of the document below
            </span>
            <input
              type="text"
              className=" font-SeoulNamsan outline-none w-[384px] h-[59px] rounded-[4px] gap-[12px] pt-[16px] pr-[24px] pb-[16px] pl-[24px] bg-[#F4F3EF]"
              placeholder="Document Name"
            />
          </div>
          <button
            type="submit"
            onClick={() => uploadBtn()}
            className={` flex items-center justify-center w-[384px] h-[48px] rounded-[8px] shadow-[0px_4px_8px_0px_#0000001F] ${clientSide?"bg-main-blue":"bg-g2"}`}
          >
            <div className="w-auto flex gap-[8px]">
              <img
                src="/icons/uploadWhite.svg"
                alt="upload"
                className="w-[20px] h-[20px]"
              />
              <span className=" font-PenumbraSansStd text-[15px] leading-[21px] tracking-[1px] text-[#FFE6E6]">
                Upload
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
