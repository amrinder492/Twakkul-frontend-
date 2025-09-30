import Link from "next/link";

const properties = [
  {
    title: "Property Name",
    location: "The Palm, Dubai, UAE",
    id: "136",
  },
  {
    title: "Property Name",
    location: "The Palm, Dubai, UAE",
    id: "136",
  },
  {
    title: "Property Name",
    location: "The Palm, Dubai, UAE",
    id: "136",
  },
  {
    title: "Property Name",
    location: "The Palm, Dubai, UAE",
    id: "136",
  },
  {
    title: "Property Name",
    location: "The Palm, Dubai, UAE",
    id: "136",
  },
  {
    title: "Property Name",
    location: "The Palm, Dubai, UAE",
    id: "136",
  },
  {
    title: "Property Name",
    location: "The Palm, Dubai, UAE",
    id: "136",
  },
  {
    title: "Property Name",
    location: "The Palm, Dubai, UAE",
    id: "136",
  },
];

const userDetails = [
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
  {
    id: 16,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 17,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 18,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
  {
    id: 19,
    contact: 123456789,
    date: "12.10.24",
    unit: 2204,
    flr: 147,
  },
];

const page = () => {
  return (
// <!--     <div className="flex w-full pb-[36px]">  // from harsh branch -->
    <div className="flex w-full overflow-auto no-scrollbar outline-none border-none">
      {/* left side */}
      <div className="flex flex-col w-full no-scrollbar max-w-[392px] h-full overflow-auto gap-[8px] pt-4"
      style={{ maxHeight: 'calc(100vh - 148px)' }}>
        {properties.map((value) => {
          return (
            <div
              className="w-[392px] px-[32px] py-[8px]"
              key={value.id}
            >
              <div className="flex items-center w-[324px] h-[72px]">
                <div className="flex items-center w-[276px] h-[72px] gap-[12px]">
                  <img
                    src="/temp-images/dcl.jpeg"
                    alt="property image"
                    className="w-[92px] h-[56px] rounded-[4px]"
                  />
                  <div className="flex flex-col w-[172px] h-[55px] py-[2px] gap-[6px]">
                    <span className="font-SeoulNamsan web-h-2">
                      {value.title}
                    </span>
                    <span className="font-SeoulNamsan web-b-3 text-[#717375]">
                      {value.location}
                    </span>
                  </div>
                </div>
                <div className="flex py-3 w-[48px] h-[72px]">
                  <span className="font-SeoulNamsan font-normal text-[15px] leading-[23px] tracking-[0%] align-bottom text-[#0A0A0A]">
                    {value.id}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* right side */}
      <div className="w-full h-full overflow-auto no-scrollbar rounded-[4px] px-[48px] py-[40px] gap-6 flex flex-col border-l border-[#D8DCE0]" 
      style={{ maxHeight: 'calc(100vh - 148px)' }}>
        <div className="w-full h-auto gap-[24px] flex flex-col">
          <div className="flex w-full h-[36px] justify-between">
            <span className="font-SeoulNamsan web-h-0 text-[#000000]">
              Active Contracts
            </span>
            <span className="font-SeoulNamsan web-h-0 text-[#000000]">
              136
            </span>
          </div>

          <div className="flex flex-col w-full h-auto gap-[16px]">
          <div className="w-full border border-[#D8DCE0]"></div>


            {userDetails.map((value) => {
              return (
                <div
                  className=" flex flex-col w-full h-auto gap-[16px]"
                  key={value.id}
                >

                  <div className="flex flex-col w-full h-[100px] rounded-[4px] gap-[16px]">
                    <div className="flex flex-col w-full h-[100px] gap-[16px]">
                      <div className="flex items-center w-[276px] h-[28px] gap-[12px]">
                        <span className="font-SeoulNamsan w-[32px] h-[27px] web-h-3">
                          00{value.id}
                        </span>
                        <div className="flex items-center w-[232px] h-[28px] gap-[2px]">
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

                        <div className="flex flex-col w-[92px] h-[55px] gap-[2px] items-start">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            Contract
                          </span>
                          <span className="font-PenumbraSansStd web-b-2">
                            {value.contact}
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex flex-col w-[64px] h-[55px] gap-[2px] items-start">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            Date
                          </span>
                          <span className="font-PenumbraSansStd web-b-2">
                            {value.date}
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex flex-col w-[34px] h-[55px] gap-[2px] items-start">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            Unit
                          </span>
                          <span className="font-PenumbraSansStd web-b-2">
                            {value.unit}
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex flex-col w-[32px] h-[55px] gap-[2px] items-start">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            FLR
                          </span>
                          <span className="font-PenumbraSansStd web-b-2">
                            {value.flr}
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex flex-col w-[64px] h-[55px] gap-[2px] items-start">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            CAT/TYP
                          </span>
                          <span className="font-PenumbraSansStd web-b-2">
                            5B AP A
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex flex-col w-[87px] h-[55px] gap-[2px] items-start">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            AED
                          </span>
                          <span className="font-PenumbraSansStd web-b-2">
                            000,000,000
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <Link href="/properties/sold-unit-details">
                        <div className="flex flex-col w-[30px] h-[55px] gap-[2px] ">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            ViEW
                          </span>

                          <img
                            src="/icons/eye.svg"
                            alt="eye"
                            className="w-[30px] h-[28px] hover:cursor-pointer"
                          />
                        </div>
                        </Link>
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
};

export default page;
