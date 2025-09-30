import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  dateCreated: string;
  supplier: string;
  contract: string;
  orderNo: string;
  property: string;
  repeatEvery: string;
  firstInvoiceDate: string;
  lastInvoiceDate: string;
  terms: string;
  subject: string;
  si: number;
  unitNo: string;
  description: string;
  quantity: number;
  aedRate: string;
  discount: string;
  aedAmount: string;
  notes: string;
  subTotal: string;
  vat: string;
  adjustment: string;
  total: string;
};

const NewSupplierReoccuringInvoiceForm = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    // watch,
    // formState: { errors, isSubmitting },
  } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);

  return (
    <div
      className=" absolute overflow-hidden flex flex-col w-auto max-h-[660px] rounded-[16px] px-9 py-7 bg-white rounded-4"
      onClick={(e) => e.stopPropagation()}
    >
      {/* heading section */}
      <div className="flex flex-col w-full h-[45px] gap-2 pt-4">
        <div className="w-full flex justify-between">
          <span className=" h-2b text-[#01407E]">
            New supplier recurring Invoice
          </span>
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
              <label htmlFor="dateCreated" className="web-b-2 font-SeoulNamsan">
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
              <label htmlFor="supplier" className="web-b-2 font-SeoulNamsan">
                Supplier
              </label>
              {/* dropdown */}
              <div className="relative w-[320px] h-11 border rounded-[4px] border-[#B3E5FC]">
                <button
                  className="flex justify-end items-center w-full h-full px-4"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "supplier" ? null : "supplier"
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
                {openDropdown === "supplier" && (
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
              <label htmlFor="contact" className="web-b-2 font-SeoulNamsan">
                Contract
              </label>
              {/* dropdown */}
              <div className="relative w-[320px] h-11 border rounded-[4px] border-[#B3E5FC]">
                <button
                  className="flex justify-end items-center w-full h-full px-4"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "contract" ? null : "contract"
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
                {openDropdown === "contract" && (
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
              <label htmlFor="orderNo" className="web-b-2 font-SeoulNamsan">
                Order Number
              </label>
              {/* dropdown */}
              <div className="relative w-[320px] h-11 border rounded-[4px] border-[#B3E5FC]">
                <button
                  className="flex justify-end items-center w-full h-full px-4"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "orderNo" ? null : "orderNo"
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
                {openDropdown === "orderNo" && (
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
              <div className="relative w-[320px] h-11 border rounded-[4px] border-[#B3E5FC]">
                <button
                  className="flex justify-end items-center w-full h-full px-4"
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
          </div>
          {/* right side */}
          <div className="w-[460px] flex flex-col gap-2 py-5">
            <div className="w-full flex items-center justify-between">
              <label htmlFor="repeatEvery" className="web-b-2 font-SeoulNamsan">
                Repeat Every
              </label>
              {/* dropdown */}
              <div className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  className="flex justify-end items-center w-full h-full px-2"
                  onClick={() =>
                    setOpenDropdown(openDropdown === "terms" ? null : "terms")
                  }
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>

                {/* dropdown values */}
                {openDropdown === "terms" && (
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
              <label
                htmlFor="first-invoice-date"
                className="web-b-2 font-SeoulNamsan"
              >
                First Invoice Date
              </label>
              <div className="relative h-11 flex w-full justify-end md:max-w-[292px] cursor-pointer">
                <input
                  type="date"
                  {...register("firstInvoiceDate")}
                  id="first-invoice-date"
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
              <label
                htmlFor="last-invoice-date"
                className="web-b-2 font-SeoulNamsan"
              >
                Last Invoice Date
              </label>
              <div className="relative h-11 flex w-full justify-end md:max-w-[292px] cursor-pointer">
                <input
                  type="date"
                  {...register("lastInvoiceDate")}
                  id="last-invoice-date"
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
              <label htmlFor="terms" className="web-b-2 font-SeoulNamsan">
                Terms
              </label>
              <div className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  className="flex justify-end items-center w-full h-full px-2"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "repeatEvery" ? null : "repeatEvery"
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
                {openDropdown === "repeatEvery" && (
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
        <div className="w-full flex flex-col pt-12 pb-4">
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
              <span className="web-h-5">Unit No.</span>
              <input
                type="text"
                {...register("unitNo")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[88px] rounded-[4px]"
              />
              <input
                type="text"
                {...register("unitNo")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[88px] rounded-[4px]"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Description</span>
              <input
                type="text"
                {...register("description")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[356px] rounded-[4px]"
              />
              <input
                type="text"
                {...register("description")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[356px] rounded-[4px]"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Quantity</span>
              <input
                type="text"
                {...register("quantity")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[64px] rounded-[4px] placeholder:text-end"
                placeholder="000"
              />
              <input
                type="text"
                {...register("quantity")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[64px] rounded-[4px] placeholder:text-end"
                placeholder="000"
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
              {/* dropdown */}
              <div className="relative border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[88px] rounded-[4px] placeholder:text-end">
                <button
                  className="flex justify-end items-center w-full h-full px-2 gap-1"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "discountaed" ? null : "discountaed"
                    )
                  }
                >
                  {" "}
                  <span>AED</span>
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>

                {/* dropdown values */}
                {openDropdown === "discountaed" && (
                  <div className="w-full z-10 absolute mt-2 bg-white border rounded-md shadow-lg">
                    <div className="block px-2 py-2 text-gray-800 hover:bg-gray-100">
                      10 AED
                    </div>
                    <div className="block px-2 py-2 text-gray-800 hover:bg-gray-100">
                      20 AED
                    </div>
                    <div className="block px-2 py-2 text-gray-800 hover:bg-gray-100">
                      50 AED
                    </div>
                  </div>
                )}
              </div>
              <div className="relative border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[88px] rounded-[4px] placeholder:text-end">
                <button
                  className="flex justify-end items-center w-full h-full px-2 gap-1"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "discountpercent"
                        ? null
                        : "discountpercent"
                    )
                  }
                >
                  {" "}
                  <span>%</span>
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>

                {/* dropdown values */}
                {openDropdown === "discountpercent" && (
                  <div className="w-full z-10 absolute mt-2 bg-white border rounded-md shadow-lg">
                    <div className="block px-2 py-2 text-gray-800 hover:bg-gray-100">
                      5 %
                    </div>
                    <div className="block px-2 py-2 text-gray-800 hover:bg-gray-100">
                      10 %
                    </div>
                    <div className="block px-2 py-2 text-gray-800 hover:bg-gray-100">
                      20%
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">AED Amount</span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  {...register("aedAmount")}
                  className="border border-[#B3E5FC] h-11 px-2 outline-none w-[264px] md:w-[140px] rounded-[4px] placeholder:text-end"
                  placeholder="00.00"
                />
                <img
                  src="/icons/crossBlue.svg"
                  alt="cancel"
                  className="w-5 h-5"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  {...register("aedAmount")}
                  className="border border-[#B3E5FC] h-11 px-2 outline-none w-[264px] md:w-[140px] rounded-[4px] placeholder:text-end"
                  placeholder="00.00"
                />
                <img
                  src="/icons/crossBlue.svg"
                  alt="cancel"
                  className="w-5 h-5"
                />
              </div>
            </div>
          </div>
        </div>
        {/* section 4 */}
        <div className="flex w-full min-h-11 gap-5 items-center">
          <div className="flex gap-1 items-center h-6">
            <img src="/icons/addBlue.svg" alt="add" className="w-5 h-5" />
            <span className="web-b-3">Add Another Item</span>
          </div>
          <div className="flex gap-1 items-center h-6">
            <img
              src="/icons/crossBlue.svg"
              alt="cancel"
              className="w-[17px] h-[17px]"
            />
            <span className="web-b-3">Delete All</span>
          </div>
        </div>
        {/* section 5 */}
        <div className="w-full flex justify-between gap-8 flex-col md:flex-row items-end">
          {/* section 5 left */}
          <div className="md:w-[478px] flex flex-col pt-4 gap-2">
            <span className="web-h-2">Notes</span>
            <textarea
              {...register("notes")}
              id="notes"
              className="w-full border border-[#B3E5FC] h-[148px] px-2 rounded-[4px] outline-none"
            ></textarea>
          </div>
          {/* section 5 right */}
          <div className="flex flex-col w-[430px] gap-2 px-6">
            <div className="w-full flex justify-between items-center gap-10">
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
            <div className="w-full flex justify-between items-center gap-10">
              <label htmlFor="VAT(5%)" className="web-b-2">
                VAT(5%)
              </label>
              <input
                type="text"
                {...register("vat")}
                id="VAT(5%)"
                className="w-[236px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2 placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className="w-full flex justify-between items-center gap-10">
              <label htmlFor="Adjustments" className="web-b-2">
                Adjustments
              </label>
              <input
                type="text"
                {...register("adjustment")}
                id="Adjustments"
                className="min-w-[236px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2 placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className="w-full flex justify-between items-center gap-10">
              <label htmlFor="total" className="web-b-2">
                Total
              </label>
              <input
                type="text"
                {...register("total")}
                id="total"
                className="w-[236px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2 placeholder:text-end"
                placeholder="00.00"
              />
            </div>
          </div>
        </div>
        {/* section 6 */}
        <div className="w-full flex flex-col md:flex-row justify-center gap-4 md:gap-2 pt-12 pb-3">
          <button className="md:w-[160px] h-12 font-PenumbraSansStd border rounded-[4px] border-[#D8DCE0]  bg-[#F5F5F5] web-h-4 text-[#01407E]">
            Cancel
          </button>
          <button
            type="submit"
            className="md:w-[300px] h-12 font-PenumbraSansStd border rounded-[4px] border-[#D8DCE0]  bg-main-blue text-white web-h-4"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewSupplierReoccuringInvoiceForm;
