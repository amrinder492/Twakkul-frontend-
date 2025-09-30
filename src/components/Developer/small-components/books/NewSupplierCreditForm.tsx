import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  dateCreated: string;
  supplier: string;
  accountNo: string;
  contract: string;
  originalInvoice: string;
  reference: string;
  si: number;
  item: string;
  quantity: number;
  aedRate:string,
  discount: string;
  aedAmount: string;
  notes: string;
  subTotal: string;
  vat: string;
  adjustment: string;
  totalPaid: string;
};

const NewSupplierCreditForm = () => {
  const [contract, setContract] = useState(false);
  const [originalInvoice, setOriginalInvoice] = useState(false);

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
      <div className="flex flex-col w-full h-[45px] gap-2 pt-4">
        <div className="w-full flex justify-between">
          <span className=" h-2b text-[#01407E]">New Supplier Credit</span>
          <div className="flex gap-1">
            <span className="link-1 text-[#717375] pt-[2px]">Credit Note No.</span>
            <span className="h-2b">10123</span>
          </div>
        </div>

        <div className="w-full border border-[#D8DCE0]"></div>
      </div>

      {/* main section */}
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full max-h-[559px] overflow-auto no-scrollbar">
        {/* section 1 */}
        <div className="w-full flex gap-[72px] flex-col md:flex-row justify-between">
          {/* left side */}
          <div className="w-[460px] flex flex-col gap-2 py-5">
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
              <label htmlFor="supplier" className="web-b-2 font-SeoulNamsan">
                Supplier
              </label>
              <input
                type="text"
                id="supplier"
                {...register("supplier")}
                className="w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>
            <div className="w-full flex items-center justify-between">
              <label htmlFor="accountNo" className="web-b-2 font-SeoulNamsan">
                Account No.
              </label>
              <input
                type="text"
                id="accountNo"
                {...register("accountNo")}
                className="w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>
          </div>
          {/* right side */}
          <div className="w-[460px] flex flex-col gap-2 py-5">
            <div className="w-full flex items-center justify-between">
              <label htmlFor="contract" className="web-b-2 font-SeoulNamsan">
                Contract
              </label>
              <div className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]" >
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-3 py-2"
                  onClick={() => setContract(!contract)}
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
                htmlFor="originalInvoice"
                className="web-b-2 font-SeoulNamsan"
              >
                Original Invoice
              </label>
              <div className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-3 py-2"
                  onClick={() => setOriginalInvoice(!originalInvoice)}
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
              <label htmlFor="reference" className="web-b-2 font-SeoulNamsan">
                Reference
              </label>
              <input
                type="text"
                id="reference"
                {...register("reference")}
                className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>
          </div>
        </div>
        {/* section 2 */}
        <div className="w-full flex flex-col py-12">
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
              <input
                type="text"
                {...register("si")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[40px] rounded-[4px]"
                placeholder="01"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Item</span>
              <input
                type="text"
                {...register("item")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] lg:w-[450px] rounded-[4px]"
                placeholder="Auto filled from Supplier Invoice"
              />
              <input
                type="text"
                {...register("item")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] lg:w-[450px] rounded-[4px]"
                placeholder="Auto filled from Supplier Invoice"
              />
              <input
                type="text"
                {...register("item")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] lg:w-[450px] rounded-[4px]"
                placeholder="Auto filled from Supplier Invoice"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Quantity</span>
              <input
                type="text"
                {...register("quantity")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[88px] rounded-[4px] placeholder:text-end"
                placeholder="000"
              />
              <input
                type="text"
                {...register("quantity")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[88px] rounded-[4px] placeholder:text-end"
                placeholder="000"
              />
              <input
                type="text"
                {...register("quantity")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[88px] rounded-[4px] placeholder:text-end"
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
              <input
                type="text"
                {...register("aedRate")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end" 
                placeholder="00.00"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2 md:w-22 ">
              <label htmlFor="contract" className="web-h-5 font-SeoulNamsan">
                Discount
              </label>
              <div className="w-full h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-3 py-2 gap-2"
                  onClick={() => setContract(!contract)}
                >
                  AED
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
              <div className="w-full h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-3 py-2 gap-2"
                  onClick={() => setContract(!contract)}
                >
                  AED
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
              <div className="w-full h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-3 py-2 gap-2"
                  onClick={() => setContract(!contract)}
                >
                  AED
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2 ">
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
              <input
                type="text"
                {...register("aedAmount")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
            </div>
          </div>
        </div>
        {/* section 3 */}
        <div className="w-full flex justify-between gap-8 flex-col md:flex-row">
          {/* section 3 left */}
          <div className="md:w-[478px] flex flex-col gap-2">
            <span className="web-h-2">Notes</span>
            <textarea
             {...register("notes")}
              id="notes"
              className="w-full border border-[#B3E5FC] h-[164px] rounded-[4px] outline-none px-2"
            ></textarea>
          </div>
          {/* section 3 right */}
          <div className="flex flex-col w-[430px] gap-2 ">
            <div className="w-full flex justify-between items-center gap-20">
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

            <div className="w-full flex justify-between items-center gap-20">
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
            <div className="w-full flex justify-between items-center gap-20">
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
            <div className="w-full flex justify-between items-center gap-20">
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
        {/* section 4 */}
        <div className="w-full flex flex-col md:flex-row justify-center gap-4 md:gap-2 py-12 pb-3">
          <button
            className="md:w-[160px] h-12 font-PenumbraSansStd border rounded-[4px] border-[#D8DCE0]  bg-[#F5F5F5] web-h-4 text-[#01407E]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="md:w-[300px] h-12 font-PenumbraSansStd border rounded-[4px] border-[#D8DCE0]  bg-main-blue text-white web-h-4"
          >
            Save as open
          </button>
          <button
            type="submit"
            className="md:w-[300px] h-12 font-PenumbraSansStd border rounded-[4px] border-[#D8DCE0] bg-[#F4F3EF] text-[#01407E] web-h-4"
          >
            Transacted
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewSupplierCreditForm;
