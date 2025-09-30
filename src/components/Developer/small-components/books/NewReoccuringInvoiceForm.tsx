import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  customer: string;
  contractNo: string;
  property: string;
  salesPerson: string;
  repeatEvery: string;
  startDate: string;
  endDate: string;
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

const NewReoccuringInvoiceForm = () => {
  // const [isCustomerOpen, setIsCustomerOpen] = useState(false);
  // const [isContractOpen, setIsContractOpen] = useState(false);
  // const [isPropertyOpen, setIsPropertyOpen] = useState(false);
  // const [isSalesPersonOpen, setIsSalesPersonOpen] = useState(false);
  // const [isRepeatEveryOpen, setIsRepeatEveryOpen] = useState(false);
  // const [isUnitInfoOpen, setIsUnitInfoOpen] = useState(false);
  // const [isTermsOpen, setIsTermsOpen] = useState(false);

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
      className=" absolute overflow-hidden flex flex-col w-auto max-w-[1064px] max-h-[660px] h-auto rounded-[16px] px-9 py-7 bg-white rounded-4"
      onClick={(e) => e.stopPropagation()}
    >
      {/* heading section */}
      <div className="flex flex-col w-full gap-2 pt-4">
        <div className="w-full flex justify-between">
          <span className=" h-2b text-[#01407E]">New RECURRING Invoice</span>
        </div>

        <div className="w-full border border-[#D8DCE0]"></div>
      </div>

      {/* main section */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col w-full max-h-[559px] overflow-auto no-scrollbar"
      >
        {/* section 1 */}
        <div className="flex w-full gap-[72px]">
          {/* left */}
          <div className="w-[460px] flex flex-col gap-2 py-5">
            {/* customer */}
            <div className="w-full h-11 flex justify-between items-center">
              <span className="web-b-2">Customer</span>
              {/* dropdown */}
              <div className="relative w-[320px] h-11 border rounded-[4px] border-[#B3E5FC]">
                <button
                  className="flex justify-end items-center w-full h-full px-4"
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
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Action
                    </div>
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Another action
                    </div>
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Something else here
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* contract no */}
            <div className="w-full h-11 flex justify-between items-center">
              <span className="web-b-2">Contract No.</span>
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
                  <div className="w-full z-10  absolute mt-2 bg-white border rounded-md shadow-lg">
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Action
                    </div>
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Another action
                    </div>
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Something else here
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* property */}
            <div className="w-full h-11 flex justify-between items-center">
              <span className="web-b-2">Property</span>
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
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Action
                    </div>
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Another action
                    </div>
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Something else here
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* salesperson */}
            <div className="w-full h-11 flex justify-between items-center">
              <span className="web-b-2">Salesperson</span>
              {/* dropdown */}
              <div className="relative w-[320px] h-11 border rounded-[4px] border-[#B3E5FC]">
                <button
                  className="flex justify-end items-center w-full h-full px-4"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "salesperson" ? null : "salesperson"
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
                {openDropdown === "salesperson" && (
                  <div className="w-full z-10 absolute mt-2 bg-white border rounded-md shadow-lg">
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Action
                    </div>
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Another action
                    </div>
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Something else here
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* right */}
          <div className="w-[460px] flex flex-col gap-2 py-5">
            {/* Repeat Every */}
            <div className="flex w-full h-11 justify-between items-center">
              <div className="flex gap-1 items-center">
                <span className="web-b-2">Repeat Every</span>
              </div>

              {/* dropdown */}
              <div className="relative w-[292px] h-11 border rounded-[4px] border-[#B3E5FC]">
                <button
                  className="flex justify-end items-center w-full h-full px-4"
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
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Action
                    </div>
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Another action
                    </div>
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Something else here
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* start date */}
            <div className="flex w-full h-11 justify-between items-center">
              <span className="web-b-2">Start Date</span>
              <div className="relative flex h-full w-full justify-end max-w-[292px] cursor-pointer">
                <input
                  type="date"
                  {...register("startDate")}
                  id="start-Date"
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

            {/* end date */}
            <div className="flex w-full h-11 justify-between items-center">
              <span className="web-b-2">End Date</span>
              <div className="relative flex h-full w-full justify-end max-w-[292px] cursor-pointer">
                <input
                  type="date"
                  {...register("endDate")}
                  id="end-Date"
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

            {/* Terms */}
            <div className="flex w-full h-11 justify-between items-center">
              <div className="flex gap-1 items-center">
                <span className="web-b-2">Terms</span>
                <img
                  src="/icons/info.svg"
                  alt="info"
                  className="w-[18px] h-[18px]"
                />
              </div>

              {/* dropdown */}
              <div className="relative w-[292px] h-11 border rounded-[4px] border-[#B3E5FC]">
                <button
                  className="flex justify-end items-center w-full h-full px-4"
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
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Action
                    </div>
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Another action
                    </div>
                    <div
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Something else here
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* section 2 */}
        <div className="w-full items-center flex pt-6 justify-between gap-20">
          <span className="web-b-2">Subject</span>
          <input
            type="text"
            {...register("subject")}
            id="subject"
            className="w-full h-11 border border-[#B3E5FC] outline-none px-4 rounded-[4px]"
          />
        </div>

        {/* section 3 */}
        <div className="flex justify-between items-center w-full h-auto pt-12 pb-4">
          {/* si */}
          <div className="w-[40px] items-center flex flex-col gap-2">
            <span className="web-h-5">SI</span>
            <input
              type="text"
              {...register("si")}
              id="si"
              className="h-11 w-full border border-[#B3E5FC] text-[#0A0A0A] px-2 rounded-[4px] outline-none"
              placeholder="01"
            />
            <input
              type="text"
              {...register("si")}
              id="si"
              className="h-11 w-full border border-[#B3E5FC] text-[#0A0A0A] px-2 rounded-[4px] outline-none"
              placeholder="01"
            />
          </div>
          {/* unit no */}
          <div className="w-auto  flex flex-col gap-2">
            <span className="web-h-5">Unit No.</span>
            <div className="relative w-[88px] h-11 border rounded-[4px] border-[#B3E5FC]">
              <button
                className="flex justify-end items-center w-full h-full px-4 outline-none"
                // onClick={() => setIsUnitInfoOpen(!isUnitInfoOpen)}
              >
                <img
                  src="/icons/arrowDown.svg"
                  alt="arrowDown"
                  className="w-[10px] h-[10px]"
                />
              </button>
            </div>
            <div className="relative w-[88px] h-11 border rounded-[4px] border-[#B3E5FC]">
              <button
                className="flex justify-end items-center w-full h-full px-4 outline-none"
                // onClick={() => setIsUnitInfoOpen(!isUnitInfoOpen)}
              >
                <img
                  src="/icons/arrowDown.svg"
                  alt="arrowDown"
                  className="w-[10px] h-[10px]"
                />
              </button>
            </div>
          </div>
          {/* description */}
          <div className="w-auto  flex flex-col gap-2">
            <span className="web-h-5">Description</span>
            <input
              type="text"
              {...register("description")}
              id="description"
              className="w-[356px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2"
            />
            <input
              type="text"
              {...register("description")}
              id="description"
              className="w-[356px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2"
            />
          </div>
          {/* quantity */}
          <div className="w-auto  flex flex-col gap-2">
            <span className="web-h-5">Quantity</span>
            <input
              type="text"
              {...register("quantity")}
              id="quantity"
              className="w-[64px] h-11 border border-[#B3E5FC] px-3 rounded-[4px] outline-none placeholder:text-end"
              placeholder="000"
            />
            <input
              type="text"
              {...register("quantity")}
              id="quantity"
              className="w-[64px] h-11 border border-[#B3E5FC] px-3 rounded-[4px] outline-none placeholder:text-end"
              placeholder="000"
            />
          </div>
          {/* AED Rate */}
          <div className="w-auto flex flex-col gap-2">
            <span className="web-h-5">AED Rate</span>
            <input
              type="text"
              {...register("aedRate")}
              id="aedRate"
              className="w-[140px] h-11 border border-[#B3E5FC] px-3 rounded-[4px] outline-none placeholder:text-end"
              placeholder="00.00"
            />
            <input
              type="text"
              {...register("aedRate")}
              id="aedRate"
              className="w-[140px] h-11 border border-[#B3E5FC] px-3 rounded-[4px] outline-none placeholder:text-end"
              placeholder="00.00"
            />
          </div>
          {/* discount */}
          <div className="w-auto flex flex-col gap-2">
            <span className="web-h-5">Discount</span>
            {/* dropdown */}
            <div className="relative w-[88px] h-11 border border-[#B3E5FC] rounded-[4px] placeholder:text-end">
              <button
                className="flex justify-end items-center w-full h-full px-3"
                onClick={() =>
                  setOpenDropdown(
                    openDropdown === "discountpercent"
                      ? null
                      : "discountpercent"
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
              {openDropdown === "discountpercent" && (
                <div className="w-full z-10 absolute mt-2 bg-white border rounded-md shadow-lg">
                  <div
                    className="block px-2 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    10 AED
                  </div>
                  <div
                    className="block px-2 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    50 AED
                  </div>
                  <div
                    className="block px-2 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    100 AED
                  </div>
                </div>
              )}
            </div>
            {/* dropdown */}
            <div className="relative w-[88px] h-11 border border-[#B3E5FC] rounded-[4px] placeholder:text-end">
              <button
                className="flex justify-end items-center w-full h-full px-3"
                onClick={() =>
                  setOpenDropdown(
                    openDropdown === "discountaed" ? null : "discountaed"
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
              {openDropdown === "discountaed" && (
                <div className="w-full z-10 absolute mt-2 bg-white border rounded-md shadow-lg">
                  <div
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    5%
                  </div>
                  <div
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    10%
                  </div>
                  <div
                    className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    20%
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* aed amount */}
          <div className="w-auto flex flex-col gap-2">
            <span className="web-h-5">AED Amount</span>
            <div className="flex items-center gap-2">
              <input
                type="text"
                {...register("aedAmount")}
                id="aed amount"
                className="w-[140px] h-11 border border-[#B3E5FC] outline-none px-3 rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
              <img
                src="/icons/crossBlue.svg"
                alt="crossBlue"
                className="w-5 h-5"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                {...register("aedAmount")}
                id="aed amount"
                className="w-[140px] h-11 border border-[#B3E5FC] outline-none px-3 rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
              <img
                src="/icons/crossBlue.svg"
                alt="crossBlue"
                className="w-5 h-5"
              />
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
            <img src="/icons/crossBlue.svg" alt="cancel" className="w-[18px] h-[18px]" />
            <span className="web-b-3">Delete All</span>
          </div>
        </div>
        {/* section 5 */}
        <div className="w-full flex justify-between items-end">
          {/* section 5 left */}
          <div className="w-[478px] flex flex-col pt-4 gap-2">
            <span className="web-h-2">Notes</span>
            <textarea
              {...register("notes")}
              id="notes"
              className="border border-[#B3E5FC] h-[148px] rounded-[4px] px-2 outline-none"
            ></textarea>
          </div>
          {/* section 5 right */}
          <div className="flex flex-col w-[430px] gap-2 pr-6">
            <div className="w-full flex justify-between items-center gap-12">
              <label htmlFor="subtotal" className="web-b-2 min-w-[120px] ">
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
            <div className="w-full flex justify-between items-center gap-12">
              <label htmlFor="VAT(5%)" className="web-b-2 min-w-[120px] ">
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
            <div className="w-full flex justify-between items-center gap-12">
              <label htmlFor="Adjustments" className="web-b-2 min-w-[120px] ">
                Adjustments
              </label>
              <input
                type="text"
                {...register("adjustment")}
                id="Adjustments"
                className="w-[236px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2 placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className="w-full flex justify-between items-center gap-12">
              <label htmlFor="subtotal" className="web-b-2 min-w-[120px] ">
                Total
              </label>
              <input
                type="text"
                {...register("total")}
                id="Total"
                className="w-[236px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2 placeholder:text-end"
                placeholder="00.00"
              />
            </div>
          </div>
        </div>
        {/* section 6 */}
        <div className="w-full flex justify-center gap-2 pt-12 pb-3">
          <button className="w-[160px] font-PenumbraSansStd border rounded-[4px] border-[#D8DCE0] h-12 bg-[#F5F5F5] web-h-4 text-[#01407E]">
            Cancel
          </button>
          <button
            type="submit"
            className="w-[300px] font-PenumbraSansStd border rounded-[4px]  h-12 bg-main-blue web-h-4 text-white"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewReoccuringInvoiceForm;
