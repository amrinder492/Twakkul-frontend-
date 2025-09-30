import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  dateCreated: string;
  customer: string;
  contractNo: string;
  property: string;
  salesPerson: string;
  originalInvoice: string;
  invoiceDate: string;
  refundMode: string;
  subject: string;
  si: number;
  item: string;
  quantity: number;
  aedRate: string;
  discount: string;
  aedAmount: string;
  notes: string;
  subTotal: string;
  vat: string;
  adjustment: string;
  totalRefund: string;
};

const NewCustomerRefundForm = () => {
  const {
    register,
    handleSubmit,
    // watch,
    // formState: { errors, isSubmitting },
  } = useForm<Inputs>();

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);

  return (
    <div
      className=" absolute overflow-hidden flex flex-col w-auto max-h-[660px] rounded-[16px] px-9 py-7 bg-white rounded-4"
      onClick={(e) => e.stopPropagation()}
    >
      {/* heading section */}
      <div className="flex flex-col w-full gap-2 pt-4">
        <div className="w-full flex justify-between">
          <span className=" h-2b text-[#01407E]">New Customer refund</span>
          <div className="flex gap-1">
            <span className="link-1 text-[#717375] pt-[2px]">Refund No.</span>
            <span className="h-2b">10123</span>
          </div>
        </div>

        <div className="w-full border border-[#D8DCE0]"></div>
      </div>

      {/* main section */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col w-full max-h-[559px] overflow-auto no-scrollbar"
      >
        {/* section 1 */}
        <div className="w-full flex gap-[72px] flex-col md:flex-row justify-between">
          {/* left side */}
          <div className="w-[460px] flex flex-col gap-2 justify-between py-5">
            <div className="w-full flex items-center justify-between">
              <label
                htmlFor="date-created"
                className="web-b-2 font-SeoulNamsan"
              >
                Date Created
              </label>
              <div className="relative h-11 flex w-full justify-end md:max-w-[320px] cursor-pointer">
                <input
                  type="date"
                  {...register("dateCreated")}
                  id="date-created"
                  className="w-full text-[#0A0A0A] h-full border border-[#B3E5FC] px-4 rounded-[4px] outline-none appearance-none"
                  style={{
                    WebkitAppearance: "none",
                    MozAppearance: "textfield",
                  }}
                />
                <img
                  src="/icons/calander.svg"
                  alt="calander"
                  className="absolute inset-y-0 hover:cursor-pointer bg-white cursor-pointer right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none"
                />
              </div>
            </div>
            <div className="w-full flex items-center justify-between">
              <label htmlFor="customer" className="web-b-2 font-SeoulNamsan">
                Customer
              </label>
              {/* dropdown */}
              <div className="relative w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  className="flex justify-end items-center w-full h-full px-2"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "customer" ? null : "customer"
                    )
                  }
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>

                {/* dropdown values */}
                {openDropdown === "customer" && (
                  <div className="w-full z-10 absolute mt-2 bg-white border rounded-md shadow-lg">
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Another action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Something else here
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="w-full flex items-center justify-between">
              <label htmlFor="contactNo" className="web-b-2 font-SeoulNamsan">
                Contract No.
              </label>
              {/* dropdown */}
              <div className="relative w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  className="flex justify-end items-center w-full h-full px-2"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "contractNo" ? null : "contractNo"
                    )
                  }
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>

                {/* dropdown values */}
                {openDropdown === "contractNo" && (
                  <div className="w-full z-10 absolute mt-2 bg-white border rounded-md shadow-lg">
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Another action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Something else here
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="w-full flex items-center justify-between">
              <label htmlFor="property" className="web-b-2 font-SeoulNamsan">
                Property
              </label>
              {/* dropdown */}
              <div className="relative w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  className="flex justify-end items-center w-full h-full px-2"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "property" ? null : "property"
                    )
                  }
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>

                {/* dropdown values */}
                {openDropdown === "property" && (
                  <div className="w-full z-10 absolute mt-2 bg-white border rounded-md shadow-lg">
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Another action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Something else here
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="w-full flex items-center justify-between">
              <label htmlFor="salesperson" className="web-b-2 font-SeoulNamsan">
                Salesperson
              </label>
              {/* dropdown */}
              <div className="relative w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  className="flex justify-end items-center w-full h-full px-2"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "salesPerson" ? null : "salesPerson"
                    )
                  }
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>

                {/* dropdown values */}
                {openDropdown === "salesPerson" && (
                  <div className="w-full z-10 absolute mt-2 bg-white border rounded-md shadow-lg">
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Another action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Something else here
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          {/* right side */}
          <div className="w-[460px] flex flex-col gap-2 py-5">
            <div className="w-full flex items-center justify-between">
              <label
                htmlFor="originalInvoice"
                className="web-b-2 font-SeoulNamsan"
              >
                Original Invoice
              </label>
              {/* dropdown */}
              <div className="relative w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  className="flex justify-end items-center w-full h-full px-2"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "originalInvoice"
                        ? null
                        : "originalInvoice"
                    )
                  }
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>

                {/* dropdown values */}
                {openDropdown === "originalInvoice" && (
                  <div className="w-full z-10 absolute mt-2 bg-white border rounded-md shadow-lg">
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Another action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Something else here
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="w-full flex items-center justify-between">
              <label htmlFor="invoice-date" className="web-b-2 font-SeoulNamsan">
                Invoice Date
              </label>
              <div className="relative h-11 flex w-full justify-end md:max-w-[292px] cursor-pointer">
                <input
                  type="date"
                  {...register("invoiceDate")}
                  id="invoice-date"
                  className="w-full text-[#0A0A0A] h-full border border-[#B3E5FC] px-4 rounded-[4px] outline-none appearance-none"
                  style={{
                    WebkitAppearance: "none",
                    MozAppearance: "textfield",
                  }}
                />
                <img
                  src="/icons/calander.svg"
                  alt="calander"
                  className="absolute inset-y-0 hover:cursor-pointer bg-white cursor-pointer right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none"
                />
              </div>
            </div>
            <div className="w-full flex items-center justify-between">
              <label htmlFor="refundMode" className="web-b-2 font-SeoulNamsan">
                Refund Mode
              </label>
              <div className="relative w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  className="flex justify-end items-center w-full h-full px-2"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "refundMode" ? null : "refundMode"
                    )
                  }
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>

                {/* dropdown values */}
                {openDropdown === "refundMode" && (
                  <div className="w-full z-10 absolute mt-2 bg-white border rounded-md shadow-lg">
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Another action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Something else here
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* section 2 */}
        <div className="w-full items-center flex justify-between gap-20 pt-6">
          <span className="web-b-2">Subject</span>
          <input
            type="text"
            {...register("subject")}
            id="subject"
            className="w-full h-11 border border-[#B3E5FC] outline-none px-4 rounded-[4px]"
          />
        </div>
        {/* section 3 */}
        <div className="w-full flex flex-col py-12">
          <div className="flex flex-col md:gap-0 gap-2 justify-between md:flex-row md:justify-between">
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">SI</span>
              <input
                type="text"
                {...register("si")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[40px] rounded-[4px]"
                placeholder="01"
              />
              <input
                type="text"
                {...register("si")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[40px] rounded-[4px]"
                placeholder="01"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Item</span>
              {/* dropdown */}
              <div className="relative border border-[#B3E5FC] h-11 px-1 outline-none w-[292px] lg:w-[450px] rounded-[4px]">
                <button
                  className="flex justify-end items-center w-full h-full px-4"
                  onClick={() =>
                    setOpenDropdown(openDropdown === "item1" ? null : "item1")
                  }
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>

                {/* dropdown values */}
                {openDropdown === "item1" && (
                  <div className="w-full z-10 absolute mt-2 bg-white border rounded-md shadow-lg">
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Another action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Something else here
                    </div>
                  </div>
                )}
              </div>
              {/* dropdown */}
              <div className="relative border border-[#B3E5FC] h-11 px-1 outline-none w-[292px] lg:w-[450px] rounded-[4px]">
                <button
                  className="flex justify-end items-center w-full h-full px-4"
                  onClick={() =>
                    setOpenDropdown(openDropdown === "item2" ? null : "item2")
                  }
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>

                {/* dropdown values */}
                {openDropdown === "item2" && (
                  <div className="w-full z-10 absolute mt-2 bg-white border rounded-md shadow-lg">
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Another action
                    </div>
                    <div className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Something else here
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Quantity</span>
              <input
                type="text"
                {...register("quantity")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[88px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
              <input
                type="text"
                {...register("quantity")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[88px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">AED Rate</span>
              <input
                type="text"
                {...register("aedRate")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
              <input
                type="text"
                {...register("aedRate")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Discount</span>
              <input
                type="text"
                {...register("discount")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[88px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
              <input
                type="text"
                {...register("discount")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[88px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">AED Amount</span>
              <input
                type="text"
                {...register("aedAmount")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
              <input
                type="text"
                {...register("aedAmount")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
            </div>
          </div>
        </div>

        {/* section 4 */}
        <div className="w-full flex justify-between gap-8 flex-col md:flex-row items-end">
          {/* section 4 left */}
          <div className="md:w-[478px] flex flex-col gap-2">
            <span className="web-h-2">Notes</span>
            <textarea
              {...register("notes")}
              id="notes"
              className="w-full border border-[#B3E5FC] h-[148px] rounded-[4px] outline-none px-2"
            ></textarea>
          </div>
          {/* section 4 right */}
          <div className="flex flex-col w-[430px] gap-2">
            <div className="w-full flex justify-between items-center gap-12">
              <label htmlFor="subtotal" className="web-b-2">
                Subtotal
              </label>
              <input
                type="text"
                {...register("subTotal")}
                id="subtotal"
                className="w-[236px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2 placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className=" whitespace-nowrap w-full flex justify-between items-center gap-12">
              <label htmlFor="VAT(5%)" className="web-b-2">
                VAT(5%) Refund
              </label>
              <input
                type="text"
                {...register("vat")}
                id="VAT(5%)"
                className="w-[236px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2 placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className="w-full flex justify-between items-center gap-12">
              <label
                htmlFor="Adjustments"
                className="web-b-2 flex gap-1 items-center"
              >
                Adjustments{" "}
                <img
                  src="/icons/info.svg"
                  alt="info-icon"
                  className="h-4 w-4"
                />
              </label>
              <input
                type="text"
                {...register("adjustment")}
                id="Adjustments"
                className="min-w-[236px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2 placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className="w-full flex justify-between items-center gap-12">
              <label htmlFor="subtotal" className="web-b-2">
                Total Refund
              </label>
              <input
                type="text"
                {...register("totalRefund")}
                id="totalRefund"
                className="w-[236px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2 placeholder:text-end"
                placeholder="00.00"
              />
            </div>
          </div>
        </div>
        {/* section 5 */}
        <div className="w-full flex flex-col md:flex-row justify-center gap-4 md:gap-2 pt-12 pb-3">
          <button className="md:w-[160px] h-12 font-PenumbraSansStd border rounded-[4px] border-[#D8DCE0] bg-[#F5F5F5] web-h-4 text-[#01407E]">
            Cancel
          </button>
          <button
            type="submit"
            className="md:w-[468px] h-12 font-PenumbraSansStd border rounded-[4px] bg-main-blue web-h-4 text-white"
          >
            SEND
          </button>
          <button
            type="submit"
            className="md:w-[160px] h-12 font-PenumbraSansStd border rounded-[4px] border-[#D8DCE0] bg-[#F5F5F5] web-h-4 text-[#01407E]"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewCustomerRefundForm;
