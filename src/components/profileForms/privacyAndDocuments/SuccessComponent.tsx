export default function SuccessComponent({showSuccessComp, clientSide=false}:{showSuccessComp:()=>void, clientSide?:boolean}) {
    return (
      <div className="absolute w-[440px] h-[185px] top-[224px] left-[600px] rounded-[8px] p-[4px] border border-[#D8DCE0] bg-white shadow-[0px_0px_18px_0px_#00000014]" onClick={(e)=>e.stopPropagation()}>
        <div className="w-[432px] h-[177px] px-[12px] pt-[12px]">
          <div className="flex justify-end w-[408px] h-[12px]">
            <img
              src="/icons/cancel.svg"
              alt="cancel"
              className="w-[12px] h-[12px] hover:cursor-pointer"
              onClick={() => showSuccessComp()}
            />
          </div>
          <div className="flex flex-col w-[408px] h-[153px] px-[12px] pt-[8px] pb-[24px] gap-[12px]">
            <span className={`font-PenumbraSansStd font-normal text-[18px] leading-[21px] tracking-[1px] ${clientSide?"text-[#01407E]":"text-[#AD0505]"} align-bottom`}>
              SUCCESS
            </span>

            <div className="w-[384px] border border-[#D8DCE0]"></div>

            <span className="font-seoul font-[400] text-[17px] leading-[27px] tracking-[-0.25%] align-bottom text-[#0A0A0A]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore exercitatio.
            </span>
          </div>
        </div>
      </div>
    );
  }