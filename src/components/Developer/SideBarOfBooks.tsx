"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const earningSection = [
  {
    name: "Customers",
    href: "/books/earnings/customers",
  },
  {
    name: "Invoices",
    href: "/books/earnings/invoice",
  },
  {
    name: "Recurring Invoice",
    href: "/books/earnings/recurring-invoice",
  },
  {
    name: "Receipts",
    href: "/books/earnings/receipts",
  },
  {
    name: "Payment Received",
    href: "/books/earnings/payment-received",
  },
  {
    name: "Customer Refund",
    href: "/books/earnings/customer-refund",
  },
];

const OutgoingsSection = [
  {
    name: "Suppliers",
    href: "/books/outgoings/suppliers",
  },
  {
    name: "Supplier Invoices",
    href: "/books/outgoings/supplier-invoice",
  },
  {
    name: "Recurring Supplier Invoices",
    href: "/books/outgoings/recurring-suppliers-invoice",
  },
  {
    name: "Payments Made",
    href: "/books/outgoings/payments-made",
  },
  {
    name: "Expenses",
    href: "/books/outgoings/expenses",
  },
  {
    name: "Recurring Expenses",
    href: "/books/outgoings/recurring-expenses",
  },
  {
    name: "Supplier Credits",
    href: "/books/outgoings/supplier-credits",
  },
];

const ChartOfAccountsSection = [
  {
    name: "Assets",
    href: "/books/chart-of-accounts/assets",
  },
  {
    name: "Liabilities",
    href: "/books/chart-of-accounts/liabilities",
  },
  {
    name: "Income/Revenue",
    href: "/books/chart-of-accounts/income-revenue",
  },
  {
    name: "Equity",
    href: "/books/chart-of-accounts/equity",
  },
  {
    name: "Cost of Goods Sold COGS",
    href: "/books/chart-of-accounts/cost-of-goods-sold",
  },
  {
    name: "Operating Expenses OPEX",
    href: "/books/chart-of-accounts/operating-expenses",
  },
  {
    name: "Other Income",
    href: "/books/chart-of-accounts/other-income",
  },
  {
    name: "Other Expenses",
    href: "/books/chart-of-accounts/other-expenses",
  },
  {
    name: "General Ledger",
    href: "/books/chart-of-accounts/general-ledger",
  },
];

const reportsSection = [
  {
    name: "Profit and loss",
    href: "/books/reports/profit-and-loss",
  },
  {
    name: "Balance Sheet",
    href: "/books/reports/balance-sheet",
  },
  {
    name: "Cash Flow",
    href: "/books/reports/cash-flow",
  },
];

const SideBar = () => {
  const pathName = usePathname();

  return (
    <div className="flex flex-col max-h-screen h-auto gap-[36px] pt-[36px] border items-center px-6 overflow-y-auto w-full max-w-[280px] no-scrollbar">
      {/* earning section */}
      <div className="flex flex-col w-[220px] h-auto gap-[20px]">
        <div className="flex w-[220px] h-[28px] gap-[12px]">
          <img
            src="/icons/money-receive.svg"
            alt="money-receive"
            className="w-[20px] h-[20px]"
          />
          <span className="font-SeoulNamsan web-h-2 ">Earnings</span>
        </div>

        <div className="flex-c gap-3">
          {earningSection.map((value) => {
            const isActive = pathName.includes(value.href);
            return (
              <div
                className="flex flex-col w-[220px] h-auto gap-[12px]"
                key={value.href}
              >
                <Link href={value.href} className="h-[24px]">
                  <div className="flex w-[220px] h-[24px] justify-between items-center">
                    <span
                      className={`font-SeoulNamsan  ${
                        isActive ? "text-[#01407E] web-h-5" : "web-b-3"
                      } `}
                    >
                      {value.name}
                    </span>
                    {isActive ? (
                      <img
                        src="/icons/rightArrowBlue.svg"
                        alt="rightArrow"
                        className="w-[6px] h-[10px]"
                      />
                    ) : (
                      <img
                        src="/icons/rightArrowGrey.svg"
                        alt="rightArrow"
                        className="w-[6px] h-[10px]"
                      />
                    )}
                  </div>
                </Link>
                <div className="w-[220px] border border-[#D8DCE0]"> </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* outgoings section */}
      <div className="flex flex-col w-[220px] h-auto gap-[20px]">
        <div className="flex w-[220px] h-[28px] gap-[12px]">
          <img
            src="/icons/money-receive.svg"
            alt="money-receive"
            className="w-[20px] h-[20px]"
          />
          <span className="font-SeoulNamsan web-h-2">Outgoings</span>
        </div>
        <div className="flex-c gap-3">
          {OutgoingsSection.map((value) => {
            const isActive = pathName.includes(value.href);
            return (
              <div
                className="flex flex-col w-[220px] h-auto gap-[12px]"
                key={value.href}
              >
                <Link href={value.href}>
                  <div className="flex w-[220px] h-[24px] justify-between  items-center">
                    <span
                      className={`font-SeoulNamsan  ${
                        isActive ? "text-[#01407E] web-h-5" : "web-b-3"
                      } `}
                    >
                      {value.name}
                    </span>
                    {isActive ? (
                      <img
                        src="/icons/rightArrowBlue.svg"
                        alt="rightArrow"
                        className="w-[6px] h-[10px]"
                      />
                    ) : (
                      <img
                        src="/icons/rightArrowGrey.svg"
                        alt="rightArrow"
                        className="w-[6px] h-[10px]"
                      />
                    )}
                  </div>
                </Link>
                <div className="w-[220px] border border-[#D8DCE0]"> </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chart of accounts section */}
      <div className="flex flex-col w-[220px] h-auto gap-[20px]">
        <div className="flex w-[220px] h-[28px] gap-[12px]">
          <img
            src="/icons/chart.svg"
            alt="chart"
            className="w-[20px] h-[20px]"
          />
          <span className="font-SeoulNamsan web-h-2">Chart of Accounts</span>
        </div>

        <div className="flex-c gap-3">
          {ChartOfAccountsSection.map((value) => {
            const isActive = pathName.includes(value.href);
            return (
              <div
                className="flex flex-col w-[220px] h-auto gap-[12px]"
                key={value.href}
              >
                <Link href={value.href}>
                  <div className="flex w-[220px] h-[24px] justify-between  items-center">
                    <span
                      className={`font-SeoulNamsan  ${
                        isActive ? "text-[#01407E] web-h-5" : "web-b-3"
                      } `}
                    >
                      {value.name}
                    </span>
                    {isActive ? (
                      <img
                        src="/icons/rightArrowBlue.svg"
                        alt="rightArrow"
                        className="w-[6px] h-[10px]"
                      />
                    ) : (
                      <img
                        src="/icons/rightArrowGrey.svg"
                        alt="rightArrow"
                        className="w-[6px] h-[10px]"
                      />
                    )}
                  </div>
                </Link>
                <div className="w-[220px] border border-[#D8DCE0]"> </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* reports section */}
      <div className="flex flex-col w-[220px] h-auto gap-[20px]">
        <div className="flex w-[220px] h-[28px] gap-[12px]">
          <img
            src="/icons/diagram.svg"
            alt="diagram"
            className="w-[20px] h-[20px]"
          />
          <span className="font-SeoulNamsan web-h-2">Reports</span>
        </div>

        <div className="flex-c gap-3">
          {reportsSection.map((value) => {
            const isActive = pathName.includes(value.href);
            return (
              <div
                className="flex flex-col w-[220px] h-auto gap-[12px]"
                key={value.href}
              >
                <Link href={value.href}>
                  <div className="flex w-[220px] h-[24px] justify-between  items-center">
                    <span
                      className={`font-SeoulNamsan  ${
                        isActive ? "text-[#01407E] web-h-5" : "web-b-3"
                      } `}
                    >
                      {value.name}
                    </span>
                    {isActive ? (
                      <img
                        src="/icons/rightArrowBlue.svg"
                        alt="rightArrow"
                        className="w-[6px] h-[10px]"
                      />
                    ) : (
                      <img
                        src="/icons/rightArrowGrey.svg"
                        alt="rightArrow"
                        className="w-[6px] h-[10px]"
                      />
                    )}
                  </div>
                </Link>
                <div className="w-[220px] border border-[#D8DCE0]"> </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* settings section */}
      <Link href={"/books/settings"}>
        <div className="flex w-[220px] h-auto gap-[20px] items-center">
          <div className="flex w-[220px] h-[28px] gap-[12px]">
            <img
              src="/icons/settingsBlack.svg"
              alt="diagram"
              className="w-[20px] h-[20px]"
            />
            <span
              className={`font-SeoulNamsan web-h-2 ${
                pathName.includes("settings") && "text-[#01407E]"
              }`}
            >
              Settings
            </span>
          </div>
          {pathName.includes("settings") ? (
            <img
              src="/icons/rightArrowBlue.svg"
              alt="rightArrow"
              className="w-[6px] h-[10px]"
            />
          ) : (
            <img
              src="/icons/rightArrowGrey.svg"
              alt="rightArrow"
              className="w-[6px] h-[10px]"
            />
          )}
        </div>
      </Link>
      <div className="w-[220px] border border-[#D8DCE0]"> </div>
    </div>
  );
};

export default SideBar;
