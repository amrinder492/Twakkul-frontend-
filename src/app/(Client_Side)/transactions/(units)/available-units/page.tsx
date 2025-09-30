import Link from "next/link";

interface ConfigInterface {
  id: number;
  unit: number;
  floor: number;
  category: string;
  type: string;
}

const configProperty: ConfigInterface[] = [
  {
    id: 1,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 2,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 3,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 4,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 5,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 6,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 7,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 8,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 9,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 10,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 11,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 12,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 13,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 14,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 15,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
  {
    id: 16,
    unit: 2204,
    floor: 147,
    category: "5B Apartment",
    type: "A",
  },
];

function AvailableUnits() {
  return (
    <div className="w-full h-auto rounded-[4px] gap-[36px] bg-white">
      <div className="w-full h-auto rounded-[4px] px-[48px] py-[36px] gap-[36px] bg-white">
        <div className="flex flex-col w-full h-auto gap-[24px]">
          <div className="flex w-full max-h-[32px] h-auto justify-between ">
            <span className="font-seoul-namsan web-h-0">
              Available Units
            </span>
            <span className="font-seoul-namsan web-h-0">
              93
            </span>
          </div>

          <div className="flex flex-col w-full h-auto gap-[20px]">
            <div className="w-full border border-[#D8DCE0]"></div>

            {/* user details */}
            {configProperty.map((value) => {
              return (
                <div
                  className=" flex flex-col w-full h-auto gap-[16px]"
                  key={value.id}
                >
                  <div className="flex flex-col w-full h-[40px] rounded-[4px] gap-[16px]">
                    <div className="flex items-center w-full h-[40px] gap-[12px]">
                      <span className="font-SeoulNamsan w-[32px] h-[27px] web-b-2">
                        0{value.id}
                      </span>

                      <div className="flex items-center w-full h-[40px] justify-between">
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex items-end w-[78px] h-[28px] gap-[12px]">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            UNIT
                          </span>
                          <span className="font-SeoulNamsan web-b-2">
                            {value.unit}
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex items-end w-[84px] h-[28px] gap-[12px]">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            FLOOR
                          </span>
                          <span className="font-SeoulNamsan web-b-2">
                            {value.floor}
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex items-end w-[178px] h-[28px] gap-[12px]">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            CATEGORY
                          </span>
                          <span className=" whitespace-nowrap font-SeoulNamsan web-b-2">
                            {value.category}
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex items-end w-[72px] h-[28px] gap-[12px]">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            TYPE
                          </span>
                          <span className="font-SeoulNamsan web-b-2">
                            {value.type}
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex items-end w-[122px] h-[28px] gap-[12px]">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            AED
                          </span>
                          <span className="font-SeoulNamsan web-b-2">
                            000,000,000
                          </span>
                        </div>
                        <div className="h-[40px] border border-[#D8DCE0]"></div>

                        <div className="flex items-end w-[56px] h-[20px] gap-[6px]">
                          <span className="font-PenumbraSansStd link-1 text-[#01407E]">
                            ViEW
                          </span>

                          <Link href="/properties/available-unit-details">
                            <img
                              src="/icons/eye.svg"
                              alt="eye"
                              className="w-[20px] h-[20px]"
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

export default AvailableUnits;
