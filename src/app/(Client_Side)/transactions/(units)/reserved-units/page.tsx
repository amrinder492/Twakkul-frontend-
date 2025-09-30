import Link from "next/link";

interface ConfigInterface {
  id: number;
  contact: number;
  date: string;
  unit: number;
  flr: number;
}

const userConfig: ConfigInterface[] = [
  {
    id: 1,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 2,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 3,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 4,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 5,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 6,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 7,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 8,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 9,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 10,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 11,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 12,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 13,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 14,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 15,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
];

function ReservedUnits() {
  return (
    <div className="w-full h-auto rounded-[4px] gap-[36px] bg-white">
      <div className="w-full h-[auto] rounded-[4px] px-[48px] py-[36px] gap-[36px] bg-white">
        <div className="flex flex-col w-full h-auto gap-[24px]">
          <div className="flex w-full max-h-[32px] h-auto justify-between ">
            <span className="font-seoul-namsan web-h-0">
              Reserved Units
            </span>
            <span className="font-seoul-namsan web-h-0">
              45
            </span>
          </div>
          <div className="flex flex-col w-full h-auto gap-[20px]">
            <div className="w-full border border-[#D8DCE0]"></div>

            {/* user details */}
            {userConfig.map((value) => {
              return (
                <div
                  className=" flex flex-col w-full h-auto gap-[16px]"
                  key={value.id}
                >
                  <div className="flex flex-col w-full h-[100px] rounded-[4px] gap-[16px]">
                    <div className="flex flex-col w-full h-[100px] gap-[8px]">
                      <div className="flex items-center w-[276px] h-[28px] gap-[12px]">
                        <span className="font-SeoulNamsan w-[32px] h-[27px] web-h-3">
                          00{value.id}
                        </span>
                        <div className="flex items-center w-[232px] h-[28px] gap-[6px]">
                          <span className=" whitespace-nowrap web-h-3">
                            Buyers Full Name
                          </span>
                          <span className=" whitespace-nowrap web-b-3 text-[#717375]">
                            City, Country
                          </span>
                        </div>
                      </div>
                      <div className="flex w-full h-[64px] justify-between items-center">
                        <img
                          src="/temp-images/dcl.jpeg"
                          alt="user"
                          className="w-[48px] h-[48px] rounded-full"
                        />
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex flex-col w-[92px] h-[50px] items-start">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            Contract
                          </span>
                          <span className="font-PenumbraSansStd web-b-2">
                            {value.contact}
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex flex-col w-[64px] h-[50px] items-start">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            Date
                          </span>
                          <span className="font-PenumbraSansStd web-b-2">
                            {value.date}
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex flex-col w-[34px] h-[50px] items-start">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            Unit
                          </span>
                          <span className="font-PenumbraSansStd web-b-2">
                            {value.unit}
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex flex-col w-[32px] h-[50px] items-start">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            FLR
                          </span>
                          <span className="font-PenumbraSansStd web-b-2">
                            {value.flr}
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex flex-col w-[64px] h-[50px] items-start">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            CAT/TYP
                          </span>
                          <span className="font-PenumbraSansStd web-b-2">
                            5B AP A
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex flex-col w-[87px] h-[50px] items-start">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            AED
                          </span>
                          <span className="font-PenumbraSansStd web-b-2">
                            000,000,000
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex flex-col w-[30px] h-[50px] items-start">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            ViEW
                          </span>

                          <Link href="/properties/reserved-unit-details">
                            <img
                              src="/icons/eye.svg"
                              alt="eye"
                              className="w-[30px] h-[28px] hover:cursor-pointer"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full border border-[#D8DCE0]"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReservedUnits;
