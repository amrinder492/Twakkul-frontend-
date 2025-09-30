const revenueList = [
  {
    id: 1,
    title: "Sales Revenue",
    revenue: "100,999,24",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 2,
    title: "Other Revenue",
    revenue: "100,999,24",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 3,
    title: "Discounts, Allowances, Cancellations",
    revenue: "100,999,24",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 4,
    title: "Net Revenue",
    revenue: "100,999,24",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 5,
    title: "Cost of Goods Sold",
    revenue: "100,999,24",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 6,
    title: "Gross Profit / Loss",
    revenue: "100,999,24",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
];
const finencialRatios = [
  {
    id: 1,
    title: "Gross Profit Margin",
    revenue: "00%",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 2,
    title: "Operating Profit Margin ",
    revenue: "00%",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 3,
    title: "Return on Investment (ROI)",
    revenue: "00%",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 4,
    title: "Internal Rate of Return (IRR)",
    revenue: "00%",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 5,
    title: "Avg. Construct Cost SQF",
    revenue: "100,999,24",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 6,
    title: "Avg. Profitability SQF",
    revenue: "100,999,24",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
];

const expenses = [
  {
    id: 1,
    title: "Operating Expenses",
    revenue: "100,999,24",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
  {
    id: 2,
    title: "Depreciation and amortization expenses",
    revenue: "100,999,24",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 3,
    title: "Other Expenses",
    revenue: "100,999,24",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 4,
    title: "Total Expenses",
    revenue: "100,999,24",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangleGreen.svg",
  },
];

const ebit = [
  {
    id: 1,
    title: "Operating Profit",
    revenue: "100,999,24",
    percentage: "22.6% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
  {
    id: 2,
    title: "Interest",
    revenue: "100,999,24",
  },
  {
    id: 3,
    title: "Tax",
    revenue: "100,999,24",
  },
];

const profitLoss = [
  {
    id: 1,
    title: "Net Income",
    revenue: "100,999,24",
    percentage: "1.8% YoY",
    triangleIcon: "/icons/triangle_down.svg",
  },
];

const page = () => {
  return (
    <div className="flex flex-col w-full h-auto px-8 pt-[24px] pb-[20px] rounded-[4px] gap-[8px] border border-[#E6E6E6] bg-[#FFFFFF]">
      <div className="flex flex-col w-full pt-[12px] gap-[4px]">
        <div className="flex w-full justify-between items-center">
          <span className=" font-PenumbraSansStd h-2b text-[#01407E]">
            Profit And loss Statement
          </span>
          <span className=" font-SeoulNamsan web-h-3 text-[#0A0A0A]">All</span>
          <span className=" font-SeoulNamsan web-b-3 text-[#01407E]">
            Last 12 Months
          </span>
        </div>
        <div className="w-full border border-[#D8DCE0]"></div>
      </div>

      <div className="flex flex-col w-full h-auto gap-[16px]">
        {/* revenue section */}
        <div className="flex w-full justify-between h-auto gap-[28px] pt-6">
          <span className="w-[180px] font-SeoulNamsan web-h-2 text-[#000000]">
            Revenue
          </span>

          <div className="flex flex-col w-full h-auto gap-[12px] ">
            {/* col */}
            {revenueList.map((value) => {
              return (
                <div
                  className="flex flex-col w-full h-auto gap-[12px]"
                  key={value.id}
                >
                  <div className="flex justify-between w-full h-[27px] gap-[20px]">
                    <span
                      className={`font-SeoulNamsan ${
                        value.id === 4 || value.id === 6 ? "web-h-3" : "web-b-2"
                      } text-[#0A0A0A]`}
                    >
                      {value.title}
                    </span>
                    <div className="flex items-center h-[27px] gap-[30px]">
                      <span
                        className={`font-SeoulNamsan align-bottom ${
                          value.id === 4 || value.id === 6
                            ? "web-h-3"
                            : "web-b-2"
                        } text-[#0A0A0A]`}
                      >
                        {value.revenue === "100,999,24" ? (
                          <div className="flex gap-[12px]">
                            <span>AED</span>
                            {value.revenue}
                          </div>
                        ) : (
                          value.revenue
                        )}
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
                        <span
                          className={`font-SeoulNamsan ${
                            value.id === 4 || value.id === 6
                              ? "web-h-3"
                              : "web-b-2"
                          } text-[#0A0A0A]`}
                        >
                          {value.percentage}
                        </span>
                      </div>
                      {value.id !== 4 ? (
                        <img
                          src="/icons/rightArrowBlue.svg"
                          alt="rightArrow"
                          className="w-[7px] h-[12px]"
                        />
                      ): <div className="w-[7px] h-[12px]"></div>}
                    </div>
                  </div>
                  <div className="w-full border border-[#D8DCE0]"></div>
                </div>
              );
            })}
          </div>
        </div>
        {/* expenses section */}
        <div className="flex w-full justify-between h-auto gap-[28px] pt-6">
          <span className="w-[180px] font-SeoulNamsan web-h-2 text-[#000000]">
            Expenses
          </span>

          <div className="flex flex-col w-full h-auto gap-[12px] ">
            {/* col */}
            {expenses.map((value) => {
              return (
                <div
                  className="flex flex-col w-full h-auto gap-[12px]"
                  key={value.id}
                >
                  <div className="flex justify-between w-full h-[27px] gap-[20px]">
                    <span
                      className={`font-SeoulNamsan ${
                        value.id === 4 || value.id === 6 ? "web-h-3" : "web-b-2"
                      } text-[#0A0A0A]`}
                    >
                      {value.title}
                    </span>
                    <div
                      className={`min-w-[180px] ${
                        value.id === 4 || value.id === 6 ? "web-h-3" : "web-b-2"
                      } flex items-center h-[27px] gap-[30px]`}
                    >
                      {value.revenue === "100,999,24" ? (
                        <div className="flex gap-[12px]">
                          <span>AED</span>
                          {value.revenue}
                        </div>
                      ) : (
                        value.revenue
                      )}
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

                        <span
                          className={`font-SeoulNamsan ${
                            value.id === 4 || value.id === 6
                              ? "web-h-3"
                              : "web-b-2"
                          } text-[#0A0A0A]`}
                        >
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
        {/* ebit section */}
        <div className="flex w-full justify-between h-auto gap-[28px] pt-6">
          <span className=" w-[180px] font-SeoulNamsan web-h-2 text-[#000000]">
            EBIT
          </span>

          <div className="flex flex-col w-full h-auto gap-[12px] ">
            {/* col */}
            {ebit.map((value) => {
              return (
                <div
                  className="flex flex-col w-full h-auto gap-[12px]"
                  key={value.id}
                >
                  <div className="flex justify-between w-full h-[27px] gap-[20px]">
                    <span className="font-SeoulNamsan web-b-2 text-[#0A0A0A]">
                      {value.title}
                    </span>
                    <div className="flex items-center h-[27px] gap-[30px]">
                      {value.revenue === "100,999,24" ? (
                        <div className="flex gap-[12px] web-b-2">
                          <span>AED</span>
                          {value.revenue}
                        </div>
                      ) : (
                        value.revenue
                      )}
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
                        <span className="font-SeoulNamsan web-b-2 text-[#0A0A0A]">
                          {value.percentage}
                        </span>
                      </div>

                      <span className="w-[7px] h-[12px]"></span>
                    </div>
                  </div>
                  <div className="w-full border border-[#D8DCE0]"></div>
                </div>
              );
            })}
          </div>
        </div>
        {/* profit/loss section */}
        <div className="flex w-full justify-between h-auto gap-[28px] pt-6">
          <span className="w-[180px] font-SeoulNamsan web-h-2 text-[#000000]">
            Profit / Loss
          </span>
          <div className="flex flex-col w-full h-auto gap-[12px] ">
            {/* col */}
            {profitLoss.map((value) => {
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
                      {value.revenue === "100,999,24" ? (
                        <div className="flex gap-[12px] web-h-3">
                          <span>AED</span>
                          {value.revenue}
                        </div>
                      ) : (
                        value.revenue
                      )}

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
                      <span className="w-[7px] h-[12px]"></span>
                    </div>
                  </div>
                  <div className="w-full border border-[#D8DCE0]"></div>
                </div>
              );
            })}
          </div>
        </div>
        {/* financial ratios */}
        <div className="flex w-full justify-between h-auto gap-[28px] pt-6">
          <span className=" w-[180px] font-SeoulNamsan web-h-2 text-[#000000]">
            Financial Ratios
          </span>
          <div className="flex flex-col w-full h-auto gap-[12px] ">
            {/* col */}
            {finencialRatios.map((value) => {
              return (
                <div
                  className="flex flex-col w-full h-auto gap-[12px]"
                  key={value.id}
                >
                  <div className="flex justify-between w-full h-[27px] gap-[20px]">
                    <span className="font-SeoulNamsan web-b-2 text-[#0A0A0A]">
                      {value.title}
                    </span>
                    <div className="flex items-center h-[27px] gap-[30px]">
                      {value.revenue === "100,999,24" ? (
                        <div className="flex gap-[12px] web-b-2">
                          <span>AED</span>
                          {value.revenue}
                        </div>
                      ) : (
                        <span className="web-b-2">{value.revenue}</span>
                      )}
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
                        <span className="font-SeoulNamsan web-b-2 text-[#0A0A0A]">
                          {value.percentage}
                        </span>
                      </div>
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
