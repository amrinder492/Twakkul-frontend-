import Link from "next/link";

interface ConfigInterface {
  id: number;
  faq1: string;
  faq2: string;
}

const configFaqs: ConfigInterface[] = [
  { id: 1, faq1: "Twakkul", faq2: "Dubai" },
  {
    id: 2,
    faq1: "Property Investment in the UAE",
    faq2: "Investing in Dubai’s Real Estate",
  },
  {
    id: 3,
    faq1: "Investing in Dubai’s Off Plan Properties",
    faq2: "Investing in Dubai’s Ready Properties",
  },
  { id: 4, faq1: "Buying Real Estate in Dubai", faq2: "Mortgages in Dubai" },
  {
    id: 5,
    faq1: "Payment Plans and Purchase Fees",
    faq2: "Selling and Gifting Dubai’s Real Estate ",
  },
  {
    id: 6,
    faq1: "Tax on Dubai’s Real Estate",
    faq2: "Regulatory Bodies and Services",
  },
];

const Faqs = ({clientSide = false}: {clientSide?: boolean}) => {
  return (
    <>
      <div className=" flex flex-col w-full h-auto gap-2">
        <div className="w-full h-[68px] flex justify-between border border-solid rounded-[4px] pt-[24px] pr-[36px] pb-[20px] pl-[36px] bg-[#FFFFFF] border-[#E6E6E6]">
          <span className="w-[864px] h-[30px] font-SeoulNamsan web-h-2">
            FAQs
          </span>
        </div>
        <div className="flex flex-col w-full h-auto gap-1">
          {configFaqs.map((value) => (
            <div className="flex w-full h-auto gap-1" key={value.id}>
              <div className="flex w-full h-[69px] gap-[4px] bg-[#FFFFFF]">
                <Link href={` ${clientSide ? "/account/help-center/Twakkul" : "/profile/help/Twakkul"}`} className="w-full">
                  <div className="w-full h-[69px] border rounded-[4px] pt-[20px] pr-[36px] pb-[20px] pl-[36px] text-[#FFFFFF] border-[#E6E6E6] flex justify-between items-center gap-1 hover:cursor-pointer">
                    <span className="w-[383px] h-[27px] font-SeoulNamsan  text-[#0A0A0A] web-b-2">
                      {value.faq1}
                    </span>
                    <img
                      src="/icons/rightArrowGrey.svg"
                      alt="rightArrow"
                      className="w-[7px] h-[12px]"
                    />
                  </div>
                </Link>
              </div>
              <div className="flex w-full h-[69px] gap-[4px] bg-[#FFFFFF]">
                <div className="w-full h-[69px] border rounded-[4px] pt-[20px] pr-[36px] pb-[20px] pl-[36px] text-[#FFFFFF] border-[#E6E6E6] flex justify-between items-center gap-1 hover:cursor-pointer">
                  <span className="w-[383px] h-[27px] font-SeoulNamsan  text-[#0A0A0A] web-b-2">
                    {value.faq2}
                  </span>
                  <img
                    src="/icons/rightArrowGrey.svg"
                    alt="rightArrow"
                    className="w-[7px] h-[12px]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col w-full gap-3 mt-6">
        <span className={`w-full font-PenumbraSansStd h-2b  ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'}`}>
          OPEN TICKETS
        </span>
        <div className="border w-full text-[#D8DCE0]"></div>
      </div>
      <div className="w-full h-[107px] border rounded-[4px] pt-[24px] pr-[36px] pb-[24px] pl-[36px] flex gap-6 bg-white">
        <span className=" whitespace-nowrap font-SeoulNamsan web-b-2">
          16 Aug 24
        </span>
        <div className="flex flex-col w-[693px] h-[59px] gap-[4px]">
          <span className="font-SeoulNamsan web-h-3 text-[#0A0A0A]">
            Ticket Subject
          </span>
          <span className=" web-b-2 font-SeoulNamsan] tracking-[1%] text-[#717375]">
            Ticket Description
          </span>
        </div>
        <div className="w-48 h-[59px] flex justify-end pt-2 pb-2">
          <div className={`flex-c h-[59px] gap-3  ml-[40px] rounded-full w-[24px]   `}>
            <span className={`w-[24px] h-[24px] font-SeoulNamsan font-normal text-[13px] leading-[18px] text-white tracking-[-0.2%] text-center rounded-full leading-trim-cap-height p-1 -mt-2 ml-2  ${clientSide ? 'bg-[#01407E]' : 'bg-[#AD0505]'}`}>
              12
            </span>
            <span className="b-2">16:42</span>
          </div>
        </div>
      </div>
      <div className="flex w-full h-[275px] pt-[24px] pb-[24px] gap-[32px]">
        <div className="flex-col w-full h-[227px] border border-solid rounded-[4px] pt-[24px] pr-[36px] pb-[24px] pl-[36px] flex gap-6 bg-white">
          <div className="flex flex-col w-full h-[180px] gap-[16px]">
            <div className="flex flex-col w-full h-[45px] pt-[16px] gap-[8px]">
              <span className={`w-full h-[21px] font-PenumbraSansStd h-2b  ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'}`}>
                Contact US
              </span>
              <div className="w-full border"></div>
            </div>
            <span className="w-full h-fit web-b-2">
              If our FAQs haven&apos;t answered your query, you can get in touch
              with us for further support
            </span>
            <button className={`w-full h-[48px] rounded-[8px] font-PenumbraSansStd link-3 shadow-[#0000001F]  text-white  ${clientSide ? 'bg-main-blue' : 'bg-main'}`} >
              CREATE SUPPORT TICKET
            </button>
          </div>
        </div>
        <div className="flex-col w-full h-[227px] border border-solid rounded-[4px] pt-[24px] pr-[36px] pb-[24px] pl-[36px] flex gap-6 bg-white">
          <div className="flex flex-col w-full h-[180px] gap-[16px]">
            <div className="flex flex-col w-full h-[45px] pt-[16px] gap-[8px]">
              <span className={`w-full h-[21px] font-PenumbraSansStd h-2b  ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'}`}>
                Feedback
              </span>
              <div className="w-full border"></div>
            </div>
            <span className="w-full h-fit web-b-2">
              Your experience matters to us. We’d love to hear how we are doing,
              and what we can improve.
            </span>
            <button className={`w-full h-[48px] rounded-[8px] font-PenumbraSansStd link-3 shadow-[#0000001F]  text-white  ${clientSide ? 'bg-main-blue' : 'bg-main'}`} >
              Share Feedback
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Faqs;
