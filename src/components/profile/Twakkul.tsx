import Link from "next/link";

interface ConfigInterface {
  id: number;
  title: string;
}

const configFaqs: ConfigInterface[] = [
  {
    id: 1,
    title: "What is Twakkul?",
  },
  {
    id: 2,
    title: "Who owns Twakkul?",
  },
  {
    id: 3,
    title: "How do I use Twakkul?",
  },
  {
    id: 4,
    title: "Is Twakkul free to use?",
  },
  {
    id: 5,
    title: "How do I access the premium features?",
  },
  {
    id: 6,
    title: "How can I buy credits?",
  },
  {
    id: 7,
    title: "Can I take a break without closing my account?",
  },
  {
    id: 8,
    title: "How can I remove my account permanently?",
  },
];

const Twakkul = ({clientSide = false}: {clientSide?: boolean}) => {
  return (
    <div className="flex flex-col w-full h-[694px] gap-[8px]">
      <Link href="/profile/help/faqs">
        <div className="w-full h-[46px] gap-[24px] rounded-[4px] border border-solid bg-white border-[#E6E6E6] pt-[8px] pr-[36px] pb-[8px] pl-[36px]">
          <span className="font-SeoulNamsan web-h-2">FAQs</span>
        </div>
      </Link>

      <div className="w-full h-[68px] flex justify-between rounded-[4px] bg-white border border-[#E6E6E6] pt-[24px] pr-[36px] pb-[20px] pl-[36px]">
        <span className={` font-SeoulNamsan web-h-2  ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'} `}>Twakkul</span>
      </div>

      <div className="flex flex-col w-full h-[564px] gap-[4px]">
        {configFaqs.map((value) => (
          <Link href={` ${clientSide ? "/account/help-center/Twakkul/question" : "/profile/help/Twakkul/question"}`} key={value.id}>
            <div className=" items-center w-full h-[67px] gap-[12px] justify-between rounded-[4px] bg-white border border-[E6E6E6] pt-[20px] pr-[36px] pb-[20px] pl-[36px] flex">
              <span className="h-[27px] web-b-2">
                {value.title}
              </span>
              <img
                src="/icons/rightArrowGrey.svg"
                alt="rightArrow"
                className="w-[7px] h-[12px]"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Twakkul;
