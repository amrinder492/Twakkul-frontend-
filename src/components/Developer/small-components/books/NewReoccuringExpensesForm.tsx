import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  dateCreated: string;
  payee: string;
  property: string;
  paymentAccount: string;
  startDate: string;
  endDate: string;
  paymentMode: string;
  paymentReference: string;
  si: number;
  category: string;
  type: number;
  description: string;
  aedAmount: string;
  notes: string;
  subTotal: string;
  vat: string;
  adjustment: string;
  totalPaid: string;
};

const NewReoccuringExpensesForm = () => {
  const [isPayeeOpen, setIsPayeeOpen] = useState(false);
  const [isPropertyOpen, setIsPropertyOpen] = useState(false);
  const [isPaymentAccountOpen, setIsPaymentAccountOpen] = useState(false);
  const [isPaymentModeOpen, setIsPaymentModeOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isTypeOpen, setIsTypeOpen] = useState(false);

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
      <div className="flex flex-col w-full gap-2 pt-4">
        <div className="w-full flex justify-between">
          <span className=" h-2b text-[#01407E] ">New Reccurring Expense</span>
          <div className="flex gap-1">
            <span className="link-1 text-[#717375] pt-[2px]">
              Reccurring Expense No.
            </span>
            <span className="h-2b">10124</span>
          </div>
        </div>

        <div className="w-full border border-[#D8DCE0]"></div>
      </div>
      {/* main section */}
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full max-h-[559px] overflow-auto no-scrollbar">
        {/* section 1 */}
        <div className="w-full flex gap-[72px] flex-col md:flex-row justify-between py-5">
          {/* left side */}
          <div className="w-[460px] flex flex-col gap-2 justify-between">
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
              <label htmlFor="payee" className="web-b-2 font-SeoulNamsan">
                Payee
              </label>
              <div className="w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-3 py-2"
                  onClick={() => setIsPayeeOpen(!isPayeeOpen)}
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
            </div>

            <div className="w-full flex items-center justify-between">
              <label htmlFor="payee" className="web-b-2 font-SeoulNamsan">
                Property
              </label>
              <div className="w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-3 py-2"
                  onClick={() => setIsPropertyOpen(!isPropertyOpen)}
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
            </div>

            <div className="w-full flex items-center justify-between">
              <label htmlFor="payee" className="web-b-2 font-SeoulNamsan">
                Payment Account
              </label>
              <div className="w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-3 py-2"
                  onClick={() => setIsPaymentAccountOpen(!isPaymentAccountOpen)}
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* right side */}
          <div className="w-[460px] flex flex-col gap-2">
            <div className="w-full flex items-center justify-between">
              <label htmlFor="startDate" className="web-b-2 font-SeoulNamsan">
                Start Date
              </label>
                <div className="relative h-11 flex w-full justify-end md:max-w-[292px] cursor-pointer">
                <input
                  type="date"
                  {...register("startDate")}
                  id="start-date"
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
              <label htmlFor="end-date" className="web-b-2 font-SeoulNamsan">
                End Date
              </label>
               <div className="relative h-11 flex w-full justify-end md:max-w-[292px] cursor-pointer">
                <input
                  type="date"
                  {...register("endDate")}
                  id="end-date"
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
              <label htmlFor="payee" className="web-b-2 font-SeoulNamsan">
                Payment Mode
              </label>
              <div className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-3 py-2"
                  onClick={() => setIsPaymentModeOpen(!isPaymentModeOpen)}
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
            </div>

            <div className="w-full flex items-center justify-between">
              <label
                htmlFor="paymentReference"
                className="web-b-2 font-SeoulNamsan"
              >
                Payment Reference
              </label>
              <input
                type="text"
                id="paymentReference"
                {...register("paymentReference")}
                className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>
          </div>
        </div>
        {/* section 2 */}
        <div className="w-full flex flex-col pt-12 pb-4">
          <div className="flex flex-col md:gap-0 gap-2 justify-between md:flex-row md:justify-between items-center">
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

            <div className="w-auto flex md:flex-col justify-between gap-2">
              <label htmlFor="category" className="web-h-5 font-SeoulNamsan">
                Category
              </label>
              <div className="w-[292px] h-[44px] md:w-[250px] border border-[#B3E5FC] outline-none rounded-[4px]">
                <button
                  type="button"
                  className="flex items-center h-11 px-3 py-2 w-full justify-end"
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
              <div className="w-[292px] h-[44px] md:w-[250px] border border-[#B3E5FC] outline-none rounded-[4px]">
                <button
                  type="button"
                  className="flex items-center h-11 px-3 py-2 w-full justify-end"
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
            </div>

            <div className="w-auto flex md:flex-col justify-between gap-2">
              <label htmlFor="category" className="web-h-5 font-SeoulNamsan">
                Type
              </label>
              <div className="w-[292px] h-[44px] md:w-[250px] border border-[#B3E5FC] outline-none rounded-[4px]">
                <button
                  type="button"
                  className="flex items-center h-11 px-3 py-2 w-full justify-end"
                  onClick={() => setIsTypeOpen(!isTypeOpen)}
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
              <div className="w-[292px] h-[44px] md:w-[250px] border border-[#B3E5FC] outline-none rounded-[4px]">
                <button
                  type="button"
                  className="flex items-center h-11 px-3 py-2 w-full justify-end"
                  onClick={() => setIsTypeOpen(!isTypeOpen)}
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
            </div>

            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Description</span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  {...register("description")}
                  className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[250px] rounded-[4px]"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  {...register("description")}
                  className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[250px] rounded-[4px]"
                />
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
        {/* section 3 */}
        <div className="flex w-full gap-4 py-[10px]">
          <div className="flex gap-2 items-center">
            <img src="/icons/addBlue.svg" alt="add" className="w-5 h-5" />
            <span className="web-b-3">Add Another Item</span>
          </div>
          <div className="flex gap-2 items-center">
            <img src="/icons/crossBlue.svg" alt="cancel" className="w-[17px] h-[17px]" />
            <span className="web-b-3">Delete All</span>
          </div>
        </div>
        {/* section 4 */}
        <div className="w-full flex justify-between gap-8 flex-col md:flex-row">
          {/* section 4 left */}
          <div className="md:w-[478px] flex flex-col pt-4 gap-2">
            <span className="web-h-2">Notes</span>
            <textarea
              {...register("notes")}
              id="notes"
              className="w-full border border-[#B3E5FC] h-[148px] rounded-[4px] outline-none px-2"
            ></textarea>
          </div>
          {/* section 4 right */}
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
              <label htmlFor="totalPaid" className="web-b-2">
                Total Paid
              </label>
              <input
                type="text"
                {...register("totalPaid")}
                id="totalPaid"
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
          </div>
        </div>
        {/* section 5 */}
        <div className="w-full flex flex-col md:flex-row justify-center gap-4 md:gap-2 pt-12 pb-3">
          <button
            className="md:w-[160px] h-12 font-PenumbraSansStd border rounded-[4px] border-[#D8DCE0]  bg-[#F5F5F5] web-h-4 text-[#01407E]"
          >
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

export default NewReoccuringExpensesForm;
