export default function BuyCreditsCard({getBuyCredit, clientSide=false}:{getBuyCredit:()=>void, clientSide?:boolean}) {
    return (
      <div className="absolute flex flex-col w-[440px] h-auto gap-8 border rounded-md p-9 justify-center items-center bg-white" onClick={(e)=>e.stopPropagation()}>
        <div className="flex flex-col w-[368px] h-[324px] gap-[12px]">
          <div className="flex w-[368px] h-[60px]">
            <div className="w-[118px] h-[60px] bg-[#F4F3EF] border border-[#D8DCE0] rounded-tl-[4px] rounded-bl-[4px] flex items-center justify-center">
              <span className=" font-penumbra-sans web-l-1">
                Option 4
              </span>
            </div>
            <div className="w-[250px] h-[60px] flex justify-between border border-[#D8DCE0] pt-4 pr-6 pb-4 pl-6 rounded-tr-[4px] rounded-br-[4px]">
              <div className="flex items-center w-[83px] h-[28px]">
                <span className="font-seoul-namsan web-b-3 text-[#717375]">
                  Credits
                </span>
                <span className="w-[36px] h-[28px] font-seoul-namsan font-normal text-[19px] text-[#0A0A0A] leading-[27px] tracking-[0.01em] text-right align-bottom">
                  20
                </span>
              </div>
              <div className="flex items-center w-[64px] h-[28px]">
                <span className="font-seoul-namsan web-b-3 text-[#717375]">
                  AED
                </span>
                <span className="w-[36px] h-[28px] font-seoul-namsan font-normal text-[19px] leading-[27px] tracking-[0.01em] text-[#0A0A0A] text-right align-bottom">
                  500
                </span>
              </div>
              <div className=""></div>
            </div>
          </div>

          <div className="flex w-[368px] h-[60px]">
            <div className="w-[118px] h-[60px] bg-[#F4F3EF] border border-[#D8DCE0] rounded-tl-[4px] rounded-bl-[4px] flex items-center justify-center">
              <span className="web-l-1 font-penumbra-sans">
                Option 2
              </span>
            </div>
            <div className="w-[250px] h-[60px] flex justify-between border border-[#D8DCE0] pt-4 pr-6 pb-4 pl-6 rounded-tr-[4px] rounded-br-[4px]">
              <div className="flex items-center w-[83px] h-[28px]">
                <span className="font-seoul-namsan web-b-3 text-[#717375]">
                  Credits
                </span>
                <span className="w-[36px] h-[28px] font-seoul-namsan font-normal text-[19px] text-[#0A0A0A] leading-[27px] tracking-[0.01em] text-right align-bottom">
                  50
                </span>
              </div>
              <div className="flex items-center w-[64px] h-[28px]">
                <span className="font-seoul-namsan web-b-3 text-[#717375]">
                  AED
                </span>
                <span className="w-[36px] h-[28px] font-seoul-namsan font-normal text-[19px] leading-[27px] tracking-[0.01em] text-[#0A0A0A] text-right align-bottom">
                  75
                </span>
              </div>
              <div className=""></div>
            </div>
          </div>

          <div className="w-[368px] h-[108px]">
            <button
              type="submit"
              className="w-[368px] h-[48px] rounded-tl-[8px] rounded-tr-[8px] text-white bg-gradient-to-r from-[#856735] via-[#D1A254] to-[#F6C676] font-penumbra-sans font-normal text-[16px] leading-[21px] tracking-[0.1em] text-center align-bottom"
            >
              MOST POPULER
            </button>
            <div className="flex w-[368px] h-[60px] rounded-bl-[4px] rounded-br-[4px] overflow-hidden">
              <div className="w-[118px] h-[60px] bg-[#F4F3EF] border border-[#D1A254] rounded-bl-[4px] flex items-center justify-center">
                <span className="w-[70px] h-[26px] font-penumbra-sans web-l-1 pt-[6px]">
                  Option 3
                </span>
              </div>
              <div className="w-[250px] h-[60px] flex justify-between border border-[#D1A254] pt-4 pr-6 pb-4 pl-6 rounded-br-[4px]">
                <div className="flex items-center w-[83px] h-[28px]">
                  <span className="font-seoul-namsan web-b-3 text-[#717375]">
                    Credits
                  </span>
                  <span className="w-[36px] h-[28px] font-seoul-namsan font-normal text-[19px] text-[#0A0A0A] leading-[27px] tracking-[0.01em] text-right align-bottom">
                    100
                  </span>
                </div>
                <div className="flex items-center w-[64px] h-[28px]">
                  <span className="font-seoul-namsan font-normal web-b-3 text-[#717375]">
                    AED
                  </span>
                  <span className="w-[36px] h-[28px] font-seoul-namsan font-normal text-[19px] leading-[27px] tracking-[0.01em] text-[#0A0A0A] text-right align-bottom">
                    100
                  </span>
                </div>
                <div className=""></div>
              </div>
            </div>
          </div>

          <div className="flex w-[368px] h-[60px]">
            <div className="w-[118px] h-[60px] bg-[#F4F3EF] border border-[#D8DCE0] rounded-tl-[4px] rounded-bl-[4px] flex items-center justify-center">
              <span className=" font-penumbra-sans web-l-1">
                Option 4
              </span>
            </div>
            <div className="w-[250px] h-[60px] flex justify-between border border-[#D8DCE0] pt-4 pr-6 pb-4 pl-6 rounded-tr-[4px] rounded-br-[4px]">
              <div className="flex items-center w-[83px] h-[28px]">
                <span className="font-seoul-namsan web-b-3 text-[#717375]">
                  Credits
                </span>
                <span className="w-[36px] h-[28px] font-seoul-namsan font-normal text-[19px] text-[#0A0A0A] leading-[27px] tracking-[0.01em] text-right align-bottom">
                  500
                </span>
              </div>
              <div className="flex items-center w-[64px] h-[28px]">
                <span className="font-seoul-namsan web-b-3 text-[#717375]">
                  AED
                </span>
                <span className="w-[36px] h-[28px] font-seoul-namsan font-normal text-[19px] leading-[27px] tracking-[0.01em] text-[#0A0A0A] text-right align-bottom">
                  500
                </span>
              </div>
              <div className=""></div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className={`w-[368px] h-[56px] rounded-[4px] font-penumbra-sans h-2b text-[#FFE6E6] ${clientSide?"bg-main-blue":"bg-g2"}`}
          onClick={() => getBuyCredit()}
        >
          BUY CREDITS
        </button>

        <div className="w-[368px] h-[54px] gap-1 pr-[72px] pl-[72px] text-center">
          <span className="font-SeoulNamsan font-normal text-[#717375] text-[13px] leading-[18px] tracking-[-0.002em] text-center align-bottom">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor
          </span>
        </div>
      </div>
    );
  }