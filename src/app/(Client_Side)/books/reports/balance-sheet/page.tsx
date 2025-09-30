const currentAssets = [
  {
    id: 1,
    title: "Cash",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 2,
    title: "Accounts Receivables",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 3,
    title: "Inventory",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 4,
    title: "Prepaid Expenses",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 5,
    title: "Short Term Investment",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 6,
    title: "Total Current Assets",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
];

const fixedAssets = [
  {
    id: 1,
    title: "Long term Investment",
    revenue: "100,999,249,000",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 2,
    title: "Property, Plant and Equipment",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 3,
    title: "Less Accumulated Depreciation",
    revenue: "100,999,249,000",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 4,
    title: "Intangible Assets",
    revenue: "100,999,249,000",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 5,
    title: "Total Fixed (Long Term) Assets",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
];

const OtherAssets = [
  {
    id: 1,
    title: "Deferred Income Tax",
    revenue: "100,999,249,000",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 2,
    title: "Other",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 3,
    title: "Total Other Assets",
    revenue: "100,999,249,000",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
];

const currentLiabilities = [
  {
    id: 1,
    title: "Accounts Payable",
    revenue: "100,999,249,000",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 2,
    title: "Income Tax Payable",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 3,
    title: "Accrued Salaries and Wages",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 4,
    title: "Unearned Revenue",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 5,
    title: "Current Portion and Long Term Debt",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 6,
    title: "Total Current Liabilities",
    revenue: "100,999,249,000",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
];

const longTermLiabilities = [
  {
    id: 1,
    title: "Long Term Debt",
    revenue: "100,999,249,000",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 2,
    title: "Deferred Income Tax",
    revenue: "100,999,249,000",
  },
  {
    id: 3,
    title: "Other",
    revenue: "100,999,249,000",
  },
  {
    id: 4,
    title: "Total Long Term Liabilities",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
];

const ownersEquity = [
  {
    id: 1,
    title: "Owner’s Investment",
    revenue: "100,999,249,000",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 2,
    title: "Retained Earnings",
    revenue: "100,999,249,000",
  },
  {
    id: 3,
    title: "Other",
    revenue: "100,999,249,000",
  },
  {
    id: 4,
    title: "Total Owner's Equity",
    revenue: "100,999,249,000",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
];

const Totals = [
  {
    id: 1,
    title: "Total Assets",
    revenue: "100,999,249,000",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 2,
    title: "Total Liabilities and Owner's Equity",
    revenue: "100,999,249,000",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
];

const page = () => {
  return (
    <div className="flex flex-col w-full h-auto px-[24px] pt-[24px] pb-[20px] rounded-[4px] gap-[8px] border border-[#E6E6E6] bg-[#FFFFFF]">
      <div className="flex flex-col w-full pt-[12px] gap-[4px]">
        <div className="flex w-full justify-between items-center">
          <span className=" font-PenumbraSansStd h-2b text-[#01407E]">
            Balance Sheet
          </span>
          <span className=" font-SeoulNamsan web-h-3 text-[#0A0A0A]">All</span>
          <span className=" font-SeoulNamsan web-b-3 text-[#01407E]">
            Last 12 Months
          </span>
        </div>
        <div className="w-full border border-[#D8DCE0]"></div>
      </div>

      <div className="flex flex-col w-full h-auto gap-[16px]">
        {/* current assets section */}
        <div className="flex w-full justify-between h-auto gap-[28px] pt-6">
          <span className="w-[180px] font-SeoulNamsan web-h-2 text-[#000000]">
            Current Assets
          </span>

          <div className="flex flex-col w-full h-auto gap-[12px] ">
            {/* col */}
            {currentAssets.map((value) => {
              return (
                <div
                  className="flex flex-col w-full h-auto gap-[12px]"
                  key={value.id}
                >
                  <div className="flex justify-between w-full h-[27px] gap-[20px]">
                    <span className={`font-SeoulNamsan ${value.id===6||value.id===4?"web-h-3":"web-b-2"} text-[#0A0A0A]`}>
                      {value.title}
                    </span>
                    <div className="flex items-center h-[27px] gap-[30px]">
                      <span className={`font-SeoulNamsan ${value.id===6||value.id===4?"web-h-3":"web-b-2"} flex gap-[12px] text-[#0A0A0A]`}>
                        <span>AED</span>
                        {value.revenue}
                      </span>
                      <div className="min-w-[102px] flex gap-[6px] items-center">
                        {value.triangleIcon ? (
                          <img
                            src={value.triangleIcon}
                            alt="triangle green"
                            className="w-[14px] h-[12px]"
                          />
                        ) : (
                          <></>
                        )}
                        <span className={`font-SeoulNamsan ${value.id===6||value.id===4?"web-h-3":"web-b-2"} text-[#0A0A0A]`}>
                          {value.percentage}
                        </span>
                      </div>
                      <img
                        src="/icons/rightArrowBlue.svg"
                        alt="rightArrow"
                        className="w-[7px] h-[12px]"
                      />
                    </div>
                  </div>
                  <div className="w-full border border-[#D8DCE0]"></div>
                </div>
              );
            })}
          </div>
        </div>
        {/* fixed assets section */}
        <div className="flex w-full justify-between h-auto gap-[28px] pt-6">
          <span className="w-[180px] font-SeoulNamsan web-h-2 text-[#000000]">
            Fixed Assets
          </span>

          <div className="flex flex-col w-full h-auto gap-[12px] ">
            {/* col */}
            {fixedAssets.map((value) => {
              return (
                <div
                  className="flex flex-col w-full h-auto gap-[12px]"
                  key={value.id}
                >
                  <div className="flex justify-between w-full h-[27px] gap-[20px]">
                    <span className={`font-SeoulNamsan ${value.id===5?"web-h-3":"web-b-2"} text-[#0A0A0A]`}>
                      {value.title}
                    </span>
                    <div className="min-w-[180px] flex items-center h-[27px] gap-[30px]">
                      <span className={`font-SeoulNamsan ${value.id===5?"web-h-3":"web-b-2"} flex gap-[12px] text-[#0A0A0A]`}>
                        <span>AED</span>
                        {value.revenue}
                      </span>
                      <div className="min-w-[102px] flex gap-[6px] items-center">
                        {value.triangleIcon ? (
                          <img
                            src={value.triangleIcon}
                            alt="triangle green"
                            className="w-[14px] h-[12px]"
                          />
                        ) : (
                          <></>
                        )}

                        <span className={`font-SeoulNamsan ${value.id===5?"web-h-3":"web-b-2"} text-[#0A0A0A]`}>
                          {value.percentage}
                        </span>
                      </div>
                      <img
                        src="/icons/rightArrowBlue.svg"
                        alt="rightArrow"
                        className="w-[7px] h-[12px]"
                      />
                    </div>
                  </div>
                  <div className="w-full border border-[#D8DCE0]"></div>
                </div>
              );
            })}
          </div>
        </div>
        {/* Other Assets section */}
        <div className="flex w-full justify-between h-auto gap-[28px] pt-6">
          <span className="w-[180px] font-SeoulNamsan web-h-2 text-[#000000]">
            Other Assets
          </span>

          <div className="flex flex-col w-full h-auto gap-[12px] ">
            {/* col */}
            {OtherAssets.map((value) => {
              return (
                <div
                  className="flex flex-col w-full h-auto gap-[12px]"
                  key={value.id}
                >
                  <div className="flex justify-between w-full h-[27px] gap-[20px]">
                    <span className={`font-SeoulNamsan ${value.id===3?"web-h-3":"web-b-2"} text-[#0A0A0A]`}>
                      {value.title}
                    </span>
                    <div className="flex items-center h-[27px] gap-[30px]">
                      <span className={`font-SeoulNamsan ${value.id===3?"web-h-3":"web-b-2"} flex gap-[12px] text-[#0A0A0A]`}>
                        <span>AED</span>
                        {value.revenue}
                      </span>
                      <div className="min-w-[102px] flex gap-[6px] items-center">
                        {value.triangleIcon ? (
                          <img
                            src={value.triangleIcon}
                            alt="triangle green"
                            className="w-[14px] h-[12px]"
                          />
                        ) : (
                          <></>
                        )}
                        <span className={`font-SeoulNamsan ${value.id===3?"web-h-3":"web-b-2"} text-[#0A0A0A]`}>
                          {value.percentage}
                        </span>
                      </div>
                      <img
                        src="/icons/rightArrowBlue.svg"
                        alt="rightArrow"
                        className="w-[7px] h-[12px]"
                      />
                    </div>
                  </div>
                  <div className="w-full border border-[#D8DCE0]"></div>
                </div>
              );
            })}
          </div>
        </div>
        {/* Current Liabilities section */}
        <div className="flex w-full justify-between h-auto gap-[16px] pt-6">
          <span className=" whitespace-nowrap w-[180px] font-SeoulNamsan web-h-2 text-[#000000]">
            Current Liabilities
          </span>
          <div className="flex flex-col w-full h-auto gap-[12px] ">
            {/* col */}
            {currentLiabilities.map((value) => {
              return (
                <div
                  className="flex flex-col w-full h-auto gap-[12px]"
                  key={value.id}
                >
                  <div className="flex justify-between w-full h-[27px] gap-[20px]">
                    <span className={`font-SeoulNamsan ${value.id===6?"web-h-3":"web-b-2"} text-[#0A0A0A]`}>
                      {value.title}
                    </span>
                    <div className="flex items-center h-[27px] gap-[30px]">
                      <span className={`font-SeoulNamsan ${value.id===6?"web-h-3":"web-b-2"} flex gap-[12px] text-[#0A0A0A]`}>
                        <span>AED</span>
                        {value.revenue}
                      </span>
                      <div className="min-w-[102px] flex gap-[6px] items-center">
                        {value.triangleIcon ? (
                          <img
                            src={value.triangleIcon}
                            alt="triangle green"
                            className="w-[14px] h-[12px]"
                          />
                        ) : (
                          <></>
                        )}
                        <span className={`font-SeoulNamsan ${value.id===6?"web-h-3":"web-b-2"} text-[#0A0A0A]`}>
                          {value.percentage}
                        </span>
                      </div>
                      <img
                        src="/icons/rightArrowBlue.svg"
                        alt="rightArrow"
                        className="w-[7px] h-[12px]"
                      />
                    </div>
                  </div>
                  <div className="w-full border border-[#D8DCE0]"></div>
                </div>
              );
            })}
          </div>
        </div>
        {/* Long Term Liabilities section */}
        <div className="flex w-full justify-between h-auto gap-[28px] pt-6">
          <span className="w-[180px] font-SeoulNamsan web-h-2 text-[#000000]">
            Long Term Liabilities
          </span>
          <div className="flex flex-col w-full h-auto gap-[12px] ">
            {/* col */}
            {longTermLiabilities.map((value) => {
              return (
                <div
                  className="flex flex-col w-full h-auto gap-[12px]"
                  key={value.id}
                >
                  <div className="flex justify-between w-full h-[27px] gap-[20px]">
                    <span className={`font-SeoulNamsan ${value.id===4?"web-h-3":"web-b-2"} text-[#0A0A0A]`}>
                      {value.title}
                    </span>
                    <div className="flex items-center h-[27px] gap-[30px]">
                      <span className={`font-SeoulNamsan ${value.id===4?"web-h-3":"web-b-2"} flex gap-[12px] text-[#0A0A0A]`}>
                        <span>AED</span>
                        {value.revenue}
                      </span>
                      <div className="min-w-[102px] flex gap-[6px] items-center">
                        {value.triangleIcon ? (
                          <img
                            src={value.triangleIcon}
                            alt="triangle green"
                            className="w-[14px] h-[12px]"
                          />
                        ) : (
                          <></>
                        )}
                        <span className={`font-SeoulNamsan ${value.id===4?"web-h-3":"web-b-2"} text-[#0A0A0A]`}>
                          {value.percentage}
                        </span>
                      </div>
                      {/* <img
                        src="/icons/rightArrowBlue.svg"
                        alt="rightArrow"
                        className="w-[7px] h-[12px]"
                      /> */}
                      <span className="w-[7px] h-[12px]"></span>
                    </div>
                  </div>
                  <div className="w-full border border-[#D8DCE0]"></div>
                </div>
              );
            })}
          </div>
        </div>
        {/*Owner’s Equity section */}
        <div className="flex w-full justify-between h-auto gap-[28px] pt-6">
          <span className="w-[180px] font-SeoulNamsan web-h-2 text-[#000000]">
            Owner’s Equity
          </span>
          <div className="flex flex-col w-full h-auto gap-[12px] ">
            {/* col */}
            {ownersEquity.map((value) => {
              return (
                <div
                  className="flex flex-col w-full h-auto gap-[12px]"
                  key={value.id}
                >
                  <div className="flex justify-between w-full h-[27px] gap-[20px]">
                    <span className={`font-SeoulNamsan ${value.id===4?"web-h-3":"web-b-2"} text-[#0A0A0A]`}>
                      {value.title}
                    </span>
                    <div className="flex items-center h-[27px] gap-[30px]">
                      <span className={`font-SeoulNamsan ${value.id===4?"web-h-3":"web-b-2"} flex gap-[12px] text-[#0A0A0A]`}>
                        <span>AED</span>
                        {value.revenue}
                      </span>
                      <div className="min-w-[102px] flex gap-[6px] items-center">
                        {value.triangleIcon ? (
                          <img
                            src={value.triangleIcon}
                            alt="triangle green"
                            className="w-[14px] h-[12px]"
                          />
                        ) : (
                          <></>
                        )}
                        <span className={`font-SeoulNamsan ${value.id===4?"web-h-3":"web-b-2"} text-[#0A0A0A]`}>
                          {value.percentage}
                        </span>
                      </div>
                      {/* <img
                        src="/icons/rightArrowBlue.svg"
                        alt="rightArrow"
                        className="w-[7px] h-[12px]"
                      /> */}
                      <span className="w-[7px] h-[12px]"></span>
                    </div>
                  </div>
                  <div className="w-full border border-[#D8DCE0]"></div>
                </div>
              );
            })}
          </div>
        </div>
        {/*Totals section */}
        <div className="flex w-full justify-between h-auto gap-[28px] pt-6">
          <span className="w-[180px] font-SeoulNamsan web-h-2 text-[#000000]">
            Totals
          </span>
          <div className="flex flex-col w-full h-auto gap-[12px] ">
            {/* col */}
            {Totals.map((value) => {
              return (
                <div
                  className="flex flex-col w-full h-auto gap-[12px]"
                  key={value.id}
                >
                  <div className="flex justify-between w-full h-[27px] gap-[20px]">
                    <span className="font-SeoulNamsan web-h-3 text-[#0A0A0A]">
                      {value.title}
                    </span>
                    <div className="flex items-center h-[27px] gap-[30px]">
                      <span className="font-SeoulNamsan web-h-3 flex gap-[12px] text-[#0A0A0A]">
                        <span>AED</span>
                        {value.revenue}
                      </span>
                      <div className="min-w-[102px] flex gap-[6px] items-center">
                        {value.triangleIcon ? (
                          <img
                            src={value.triangleIcon}
                            alt="triangle green"
                            className="w-[14px] h-[12px]"
                          />
                        ) : (
                          <></>
                        )}
                        <span className="font-SeoulNamsan web-h-3 text-[#0A0A0A]">
                          {value.percentage}
                        </span>
                      </div>
                      {/* <img
                        src="/icons/rightArrowBlue.svg"
                        alt="rightArrow"
                        className="w-[7px] h-[12px]"
                      /> */}
                      <span className="w-[7px] h-[12px]"></span>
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
