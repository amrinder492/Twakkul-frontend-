import Link from "next/link";

const PaymentAndBilling = ({clientSide = false}: {clientSide?: boolean}) => {
  const paymentHistory = [
    {
      id: 1,
      date: "16 Aug 24",
      payment: "Payment for 50 credits",
      currency: "AED",
      amount: "100",
    },
    {
      id: 2,
      date: "16 Aug 24",
      payment: "Payment for 50 credits",
      currency: "AED",
      amount: "100",
    },
    {
      id: 3,
      date: "16 Aug 24",
      payment: "Payment for 50 credits",
      currency: "AED",
      amount: "100",
    },
    {
      id: 4,
      date: "16 Aug 24",
      payment: "Payment for 50 credits",
      currency: "AED",
      amount: "100",
    },
    {
      id: 5,
      date: "16 Aug 24",
      payment: "Payment for 50 credits",
      currency: "AED",
      amount: "100",
    },
    {
      id: 6,
      date: "16 Aug 24",
      payment: "Payment for 50 credits",
      currency: "AED",
      amount: "100",
    },
    {
      id: 7,
      date: "16 Aug 24",
      payment: "Payment for 50 credits",
      currency: "AED",
      amount: "100",
    },
    {
      id: 8,
      date: "16 Aug 24",
      payment: "Payment for 50 credits",
      currency: "AED",
      amount: "100",
    },
  ];

  return (
    <div className="flex flex-col border w-full h-auto gap-6 py-10 px-[72px]">
      <div className="flex flex-col w-full gap-2">
        <span className={`w-full font-PenumbraSansStd h-2b   ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'} `}>
          Payment and Billing
        </span>
        <div className="border w-full text-[#D8DCE0]"></div>
      </div>
      <div className="flex flex-col w-full h-[898px] gap-[8px]">
        {/* current billing card */}
        <div className=" flex flex-col border border-[#E6E6E6] w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] bg-[#FFFFFF] rounded-[4px]">
          <div className=" flex flex-col w-full h-[36px] gap-[8px]">
            <div className="h-[28px] w-full flex gap-[12px] ">
              <span className="h-[28px] w-full web-h-3">Current Billing</span>
              <img
                src="/icons/edit.svg"
                alt="edit"
                className="h-[24px] w-[24px] hover:cursor-pointer"
              />
            </div>
            <div className="w-full border border-[#D8DCE0]"></div>
          </div>
          <div className="flex w-full h-[27px] justify-between">
            <span className="whitespace-nowrap font-SeoulNamsan web-b-2">
              Samuel Jackson
            </span>
            <span className="whitespace-nowrap font-SeoulNamsan web-b-2">
              **** **** **** 4822
            </span>
            <span className="whitespace-nowrap font-SeoulNamsan web-b-2">
              12/2029
            </span>
          </div>
        </div>
        {/* billing address card */}
        <div className=" flex flex-col border border-[#E6E6E6] w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] bg-[#FFFFFF] rounded-[4px]">
          <div className=" flex flex-col w-full h-[36px] gap-[8px]">
              <div className="h-[28px] w-full flex gap-[12px]">
                <span className="h-[28px] w-full web-h-3">Billing Address</span>
                <Link href={"/profile/personalInfo"}>
                <img
                  src="/icons/edit.svg"
                  alt="edit"
                  className="h-[24px] w-[24px] hover:cursor-pointer"
                />
                </Link>

              </div>
            <div className="w-full border border-[#D8DCE0]"></div>
          </div>
          <div className="flex w-full h-[27px] justify-between">
            <span className="whitespace-nowrap web-b-2">
              2202 La Plage Tower, Dubai, UAE
            </span>
          </div>
        </div>
        {/* transaction history card */}
        <div className="flex flex-col w-full h-auto gap-[4px]">
          <div className="w-full h-[68px] flex justify-between rounded-[4px] border border-[#E6E6E6] bg-[#FFFFFF] pt-[24px] pr-[36px] pb-[20px] pl-[36px]">
            <span className="w-full h-[30px] font-SeoulNamsan web-h-2">
              Payment Transaction History
            </span>
          </div>
          {paymentHistory.map((value) => {
            return (
              <div
                className="w-full h-[67px] gap-[4px] rounded-[4px] border border-[#E6E6E6] bg-[#FFFFFF] px-[36px] py-[20px]"
                key={value.id}
              >
                <div className="flex w-full h-[27px] gap-[12px] justify-between">
                  <div className="flex gap-4">
                    <span className=" whitespace-nowrap font-SeoulNamsan web-b-2">
                      {value.date}
                    </span>
                    <span className=" whitespace-nowrap font-SeoulNamsan web-b-2">
                      {value.payment}
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <span className="whitespace-nowrap font-SeoulNamsan web-b-2 text-[#717375]">
                      {value.currency}
                    </span>
                    <span className=" whitespace-nowrap font-SeoulNamsan web-b-2">
                      {value.amount}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PaymentAndBilling;
