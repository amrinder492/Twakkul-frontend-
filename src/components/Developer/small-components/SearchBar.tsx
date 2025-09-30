"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import NewCustomerForm from "./books/NewCustomerForm";
import NewSupplierForm from "./books/NewSupplierForm";
import NewInvoiceForm from "./books/NewInvoiceForm";
import NewReoccuringInvoiceForm from "./books/NewReoccuringInvoiceForm";
import NewSalesReceiptForm from "./books/NewSalesReciptForm";
import NewPaymentReceivedForm from "./books/NewPaymentReceivedForm";
import NewCustomerRefundForm from "./books/NewCustomerRefundForm";
import NewSupplierInvoiceForm from "./books/NewSupplierInvoiceForm";
import NewSupplierReoccuringInvoiceForm from "./books/NewSupplierReoccuringInvoice";
import NewSupplierPaymentForm from "./books/NewSupplierPaymentForm";
import NewExpenseForm from "./books/NewExpenseForm";
import NewReoccuringExpensesForm from "./books/NewReoccuringExpensesForm";
import NewSupplierCreditForm from "./books/NewSupplierCreditForm";
import NewAssetForm from "./books/NewAssetForm";
import NewLiabilitiesForm from "./books/NewLiabilitiesForm";
import NewEquityForm from "./books/NewEquityForm";
import NewCogsForm from "./books/NewCogsForm";
import NewOpexForm from "./books/NewOpexForm";
import NewOtherIncome from "./books/NewOtherIncome";
import NewOtherExpenses from "./books/NewOtherExpensesForm";
import NewEntryForm from "./books/NewEntryForm";

const SearchBar = () => {
  const [customers, setCustomers] = useState(false);
  const [invoice, setInvoice] = useState(false);
  const [reoccuringinvoice, setReoccuringInvoice] = useState(false);
  const [salesReceipt, setSalesReceipt] = useState(false);
  const [paymentReceived, setPaymentReceived] = useState(false);
  const [customerRefund, setCustomerRefund] = useState(false);
  const [supplier, setSupplier] = useState(false);
  const [supplierInvoice, setSupplierInvoice] = useState(false);
  const [supplierReoccuringInvoice, setSupplierReoccuringInvoice] =
    useState(false);
  const [supplierPayment, setSupplierPayment] = useState(false);
  const [expense, setExpense] = useState(false);
  const [reoccuringExpense, setReoccuringExpense] = useState(false);
  const [supplierCredit, setSupplierCredit] = useState(false);
  const [asset, setAsset] = useState(false);
  const [liabilities, setLiabilities] = useState(false);
  const [equity, setEquity] = useState(false);
  const [cogs, setCogs] = useState(false);
  const [opex, setOpex] = useState(false);
  const [otherIncome, setOtherIncome] = useState(false);
  const [otherExpenses, setOtherExpenses] = useState(false);
  const [entry, setEntry] = useState(false);

  const pathName = usePathname();

  // set states for different form components according to path
  function openForm() {
    switch (true) {
      case pathName.includes("recurring-suppliers-invoice"):
        setSupplierReoccuringInvoice(true);
        break;
      case pathName.includes("recurring-invoice"):
        setReoccuringInvoice(true);
        break;
      case pathName.includes("recurring-expenses"):
        setReoccuringExpense(true);
        break;
      case pathName.includes("receipts"):
        setSalesReceipt(true);
        break;
      case pathName.includes("payment-received"):
        setPaymentReceived(true);
        break;
      case pathName.includes("customer-refund"):
        setCustomerRefund(true);
        break;
      case pathName.includes("supplier-invoice"):
        setSupplierInvoice(true);
        break;
      case pathName.includes("invoice"):
        setInvoice(true);
        break;
      case pathName.includes("suppliers"):
        setSupplier(true);
        break;
      case pathName.includes("customers"):
        setCustomers(true);
        break;
      case pathName.includes("payments-made"):
        setSupplierPayment(true);
        break;
      case pathName.includes("outgoings/expenses"):
        setExpense(true);
        break;
      case pathName.includes("supplier-credits"):
        setSupplierCredit(true);
        break;
      case pathName.includes("assets"):
        setAsset(true);
        break;
      case pathName.includes("liabilities"):
        setLiabilities(true);
        break;
      case pathName.includes("equity"):
        setEquity(true);
        break;
      case pathName.includes("cost-of-goods-sold"):
        setCogs(true);
        break;
      case pathName.includes("chart-of-accounts/operating-expenses"):
        setOpex(true);
        break;
      case pathName.includes("other-income"):
        setOtherIncome(true);
        break;
      case pathName.includes("chart-of-accounts/other-expenses"):
        setOtherExpenses(true);
        break;
      case pathName.includes("general-ledger"):
        setEntry(true);
        break;
      default:
        console.log("No matching route found");
    }
  }

  return (
    <div className="flex justify-center w-full h-[45px] gap-[24px] px-6">
      {/* form components */}

      {/* customer form component */}
      {customers && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setCustomers(false)}
        >
          <NewCustomerForm />
        </div>
      )}
      {/* invoice form component */}
      {invoice && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setInvoice(false)}
        >
          <NewInvoiceForm />
        </div>
      )}
      {/* reoccuring invoice form component */}
      {reoccuringinvoice && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setReoccuringInvoice(false)}
        >
          <NewReoccuringInvoiceForm />
        </div>
      )}
      {/* receipts form component */}
      {salesReceipt && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setSalesReceipt(false)}
        >
          <NewSalesReceiptForm />
        </div>
      )}
      {/* receipts form component */}
      {paymentReceived && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setPaymentReceived(false)}
        >
          <NewPaymentReceivedForm />
        </div>
      )}
      {/* customer refund form component */}
      {customerRefund && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setCustomerRefund(false)}
        >
          <NewCustomerRefundForm />
        </div>
      )}
      {/* supplier form component */}
      {supplier && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setSupplier(false)}
        >
          <NewSupplierForm />
        </div>
      )}
      {/* supplier invoice form component */}
      {supplierInvoice && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setSupplierInvoice(false)}
        >
          <NewSupplierInvoiceForm />
        </div>
      )}
      {/* supplier reoccuring invoice form component */}
      {supplierReoccuringInvoice && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setSupplierReoccuringInvoice(false)}
        >
          <NewSupplierReoccuringInvoiceForm />
        </div>
      )}
      {/* payments made form component */}
      {supplierPayment && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setSupplierPayment(false)}
        >
          <NewSupplierPaymentForm />
        </div>
      )}
      {/* new expenses form  */}
      {expense && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setExpense(false)}
        >
          <NewExpenseForm />
        </div>
      )}
      {/* reoccuring form */}
      {reoccuringExpense && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setReoccuringExpense(false)}
        >
          <NewReoccuringExpensesForm />
        </div>
      )}
      {/* supplier credit form */}
      {supplierCredit && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setSupplierCredit(false)}
        >
          <NewSupplierCreditForm />
        </div>
      )}
      {/* asset form */}
      {asset && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setAsset(false)}
        >
          <NewAssetForm />
        </div>
      )}
      {/* liabilities form */}
      {liabilities && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setLiabilities(false)}
        >
          <NewLiabilitiesForm />
        </div>
      )}
      {/* equity form */}
      {equity && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setEquity(false)}
        >
          <NewEquityForm />
        </div>
      )}
      {/* COGS form */}
      {cogs && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setCogs(false)}
        >
          <NewCogsForm />
        </div>
      )}
      {/* OPEX form */}
      {opex && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setOpex(false)}
        >
          <NewOpexForm />
        </div>
      )}
      {/* Other income form */}
      {otherIncome && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setOtherIncome(false)}
        >
          <NewOtherIncome />
        </div>
      )}
      {/* Other expenses form */}
      {otherExpenses && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setOtherExpenses(false)}
        >
          <NewOtherExpenses />
        </div>
      )}
      {/* Other expenses form */}
      {entry && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setEntry(false)}
        >
          <NewEntryForm />
        </div>
      )}
      {/* main */}
      <div className="flex flex-[0.5] h-[44px] rounded-[22px] items-center px-3 justify-between bg-[#F8F8F8] gap-2 border border-[#E6E6E6]">
        <img
          src="/icons/search-glass.svg"
          alt="search"
          className="w-[20px] h-[20px]"
        />
        <input
          type="text"
          name="search"
          className="w-full h-full bg-transparent outline-none"
        />
      </div>

      <div className="flex flex-[0.5] justify-between px-6">
        <div
          className="flex flex-col items-center h-[45px] gap-[4px] hover:cursor-pointer"
          onClick={() => openForm()}
        >
          <img src="/icons/add.svg" alt="add" className="w-[20px] h-[20px]" />
          <span className="font-PenumbraSansStd font-normal text-[11px] leading-[21px] tracking-[3%] align-bottom text-[#01407E]">
            CREATE
          </span>
        </div>
        <div className="h-[34px] border border-[#D8DCE0]"></div>
        <div className="flex flex-col items-center h-[45px] gap-[4px]">
          <img
            src="/icons/import.svg"
            alt="import"
            className="w-[20px] h-[20px]"
          />
          <span className="font-PenumbraSansStd font-normal text-[11px] leading-[21px] tracking-[3%] align-bottom text-[#01407E]">
            Import
          </span>
        </div>
        <div className="h-[34px] border border-[#D8DCE0]"></div>
        <div className="flex flex-col items-center h-[45px] gap-[4px]">
          <img
            src="/icons/filter.svg"
            alt="filter"
            className="w-[20px] h-[20px]"
          />
          <span className="font-PenumbraSansStd font-normal text-[11px] leading-[21px] tracking-[3%] align-bottom text-[#01407E]">
            filter
          </span>
        </div>
        <div className="h-[34px] border border-[#D8DCE0]"></div>
        <div className="flex flex-col items-center h-[45px] gap-[4px]">
          <img
            src="/icons/print.svg"
            alt="print"
            className="w-[20px] h-[20px]"
          />
          <span className="font-PenumbraSansStd font-normal text-[11px] leading-[21px] tracking-[3%] align-bottom text-[#01407E]">
            print
          </span>
        </div>
        <div className="h-[34px] border border-[#D8DCE0]"></div>
        <div className="flex flex-col items-center h-[45px] gap-[4px]">
          <img
            src="/icons/export.svg"
            alt="export"
            className="w-[20px] h-[20px]"
          />
          <span className="font-PenumbraSansStd font-normal text-[11px] leading-[21px] tracking-[3%] align-bottom text-[#01407E]">
            export
          </span>
        </div>
        <div className="h-[34px] border border-[#D8DCE0]"></div>
        <div className="flex flex-col items-center h-[45px] gap-[4px]">
          <img
            src="/icons/delete.svg"
            alt="delete"
            className="w-[20px] h-[20px]"
          />
          <span className="font-PenumbraSansStd font-normal text-[11px] leading-[21px] tracking-[3%] align-bottom text-[#01407E]">
            delete
          </span>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
