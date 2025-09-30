const FinencialsComponent = ({onClose}:{onClose:()=>void}) => {
    
    return (
      <div className="flex flex-col w-[440px] h-[594px] absolute bg-white border border-[#D8DCE0] gap-[20px]" onClick={(e)=>e.stopPropagation()}>
        <div className="flex justify-center items-center w-[440px] h-[64px]">
          <div className=" absolute top-[4px] left-[392px] w-[44px] h-[44px]">
            <img
              src="/icons/cancel.svg"
              alt="cancel"
              className="w-[16px] h-[16px] mt-3 m-auto hover:cursor-pointer"
              onClick={onClose}
            />
          </div>
          <div className="flex flex-col w-[440px] h-[64px] px-[32px] pt-[36px] gap-[12px]">
            <span className="font-PenumbraSansStd font-normal text-[18px] leading-[21px] tracking-[0.05em] text-[#01407E] align-bottom">
                Finencials
            </span>
            <div className="w-[376px] border border-[#D8DCE0]"></div>
          </div>
        </div>
  
        <div className="flex flex-col w-[440px] h-[472px] gap-[24px]">
  
          <div className="flex flex-col w-[440px] h-[142px] px-[36px] gap-[16px]">
            <span className="font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom text-[#0A0A0A]">
              Financial Statement
            </span>   
  
            <div className="flex w-[368px] h-[99px] justify-between">
  
              <div className="flex flex-col items-center w-[64px] h-[99px] gap-[12px]">
                <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[#F4F3EF]">
                  <img
                    src="/icons/eye.svg"
                    alt="eye"
                    className="w-[24px] h-[24px]"
                  />
                </div>
                <span className="font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#717375]">View</span>
              </div>
              
              <div className="flex flex-col items-center w-[64px] h-[99px] gap-[12px]">
                <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[#F4F3EF]">
                  <img
                    src="/icons/share.svg"
                    alt="share"
                    className="w-[24px] h-[24px]"
                  />
                </div>
                <span className="font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#717375]">Share</span>
              </div>
  
              <div className="flex flex-col items-center w-[64px] h-[99px] gap-[12px]">
                <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[#F4F3EF]">
                  <img
                    src="/icons/upload.svg"
                    alt="upload"
                    className="w-[24px] h-[24px]"
                  />
                </div>
                <span className="font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#717375]">Upload</span>
              </div>
  
              <div className="flex flex-col items-center w-[64px] h-[99px] gap-[12px]">
                <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[#F4F3EF]">
                  <img
                    src="/icons/download.svg"
                    alt="download"
                    className="w-[24px] h-[24px]"
                  />
                </div>
                <span className="font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#717375]">Download</span>
              </div>
            </div>
          </div>
  
          <div className="flex flex-col w-[440px] h-[142px] px-[36px] gap-[16px]">
            <span className="font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom text-[#0A0A0A]">
            Reservation Fee Receipt
            </span>   
  
            <div className="flex w-[368px] h-[99px] justify-between">
  
              <div className="flex flex-col items-center w-[64px] h-[99px] gap-[12px]">
                <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[#F4F3EF]">
                  <img
                    src="/icons/eye.svg"
                    alt="eye"
                    className="w-[24px] h-[24px]"
                  />
                </div>
                <span className="font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#717375]">View</span>
              </div>
              
              <div className="flex flex-col items-center w-[64px] h-[99px] gap-[12px]">
                <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[#F4F3EF]">
                  <img
                    src="/icons/share.svg"
                    alt="share"
                    className="w-[24px] h-[24px]"
                  />
                </div>
                <span className="font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#717375]">Share</span>
              </div>
  
              <div className="flex flex-col items-center w-[64px] h-[99px] gap-[12px]">
                <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[#F4F3EF]">
                  <img
                    src="/icons/upload.svg"
                    alt="upload"
                    className="w-[24px] h-[24px]"
                  />
                </div>
                <span className="font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#717375]">Upload</span>
              </div>
  
              <div className="flex flex-col items-center w-[64px] h-[99px] gap-[12px]">
                <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[#F4F3EF]">
                  <img
                    src="/icons/download.svg"
                    alt="download"
                    className="w-[24px] h-[24px]"
                  />
                </div>
                <span className="font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#717375]">Download</span>
              </div>
            </div>
          </div>
  
          <div className="flex flex-col w-[440px] h-[142px] px-[36px] gap-[16px]">
            <span className="font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.025em] align-bottom text-[#0A0A0A]">
            Deposit Receipt
            </span>   
  
            <div className="flex w-[368px] h-[99px] justify-between">
  
              <div className="flex flex-col items-center w-[64px] h-[99px] gap-[12px]">
                <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[#F4F3EF]">
                  <img
                    src="/icons/eye.svg"
                    alt="eye"
                    className="w-[24px] h-[24px]"
                  />
                </div>
                <span className="font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#717375]">View</span>
              </div>
              
              <div className="flex flex-col items-center w-[64px] h-[99px] gap-[12px]">
                <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[#F4F3EF]">
                  <img
                    src="/icons/share.svg"
                    alt="share"
                    className="w-[24px] h-[24px]"
                  />
                </div>
                <span className="font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#717375]">Share</span>
              </div>
  
              <div className="flex flex-col items-center w-[64px] h-[99px] gap-[12px]">
                <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[#F4F3EF]">
                  <img
                    src="/icons/upload.svg"
                    alt="upload"
                    className="w-[24px] h-[24px]"
                  />
                </div>
                <span className="font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#717375]">Upload</span>
              </div>
  
              <div className="flex flex-col items-center w-[64px] h-[99px] gap-[12px]">
                <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[#F4F3EF]">
                  <img
                    src="/icons/download.svg"
                    alt="download"
                    className="w-[24px] h-[24px]"
                  />
                </div>
                <span className="font-SeoulNamsan font-normal text-[15px] leading-[23px] align-bottom text-[#717375]">Download</span>
              </div>
            </div>
          </div>
  
        </div>
      </div>
    );
  };
  
  export default FinencialsComponent;
  