import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  dateCreated: string;
  name: string;
  contractNo: string;
  property: string;
  salesPerson: string;
  originalInvoice: string;
  invoiceDate: string;
  paymentReceived: string;
  paymentMode: string;
  si: number;
  item: string;
  invoiceAmount: string;
  amountReceived: number;
  balanceAmount: string;
  notes: string;
  subTotal: string;
  vat: string;
  adjustment: string;
  totalPaid: string;
};

const NewSalesReceiptForm = () => {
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
          <span className=" h-2b text-[#01407E]">New Sales Receipt</span>
          <div className="flex gap-1">
            <span className="link-1 text-[#717375] pt-[2px]">Receipt No.</span>
            <span className="h-2b">10123</span>
          </div>
        </div>

        <div className="w-full border border-[#D8DCE0]"></div>
      </div>
      {/* main section */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col w-full  max-h-[559px] overflow-auto no-scrollbar"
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
              <input
                type="date"
                id="dateCreated"
                {...register("dateCreated")}
                className="w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>
            <div className="w-full flex items-center justify-between">
              <label htmlFor="name" className="web-b-2 font-SeoulNamsan">
                Name
              </label>
              <input
                type="text"
                id="name"
                {...register("name")}
                className="w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>
            <div className="w-full flex items-center justify-between">
              <label htmlFor="contact-no" className="web-b-2 font-SeoulNamsan">
                Contract No.
              </label>
              <input
                type="text"
                id="contactNo"
                {...register("contractNo")}
                className="w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>
            <div className="w-full flex items-center justify-between">
              <label htmlFor="property" className="web-b-2 font-SeoulNamsan">
                Property
              </label>
              <input
                type="text"
                id="property"
                {...register("property")}
                className="w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>
            <div className="w-full flex items-center justify-between">
              <label htmlFor="salesperson" className="web-b-2 font-SeoulNamsan">
                Salesperson
              </label>
              <input
                type="text"
                id="salesperson"
                {...register("salesPerson")}
                className="w-[320px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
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
              <input
                type="text"
                id="originalInvoice"
                {...register("originalInvoice")}
                className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>
            <div className="w-full h-11 flex items-center justify-between">
              <label htmlFor="invoiceDate" className="web-b-2 font-SeoulNamsan">
                Invoice Date
              </label>
              <div className="relative flex h-full w-full justify-end max-w-[292px] cursor-pointer">
                <input
                  type="date"
                  {...register("invoiceDate")}
                  id="invoice-Date"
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
                htmlFor="paymentReceived"
                className=" whitespace-nowrap web-b-2 font-SeoulNamsan"
              >
                Payment Received
              </label>
              <div className="relative h-11 flex  w-full justify-end max-w-[292px] cursor-pointer">
                <input
                  type="date"
                  {...register("paymentReceived")}
                  id="payment-Received"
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
              {/* <input
                type="date"
                id="paymentReceived"
                {...register("paymentReceived")}
                className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              /> */}
            </div>
            <div className="w-full flex items-center justify-between">
              <label htmlFor="paymentMode" className="web-b-2 font-SeoulNamsan">
                Payment Mode
              </label>
              <input
                type="text"
                id="paymentMode"
                {...register("paymentMode")}
                className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>
          </div>
        </div>
        {/* section 2 */}
        <div className="w-full flex flex-col py-12">
          <div className="flex flex-col md:gap-0 gap-2 justify-between md:flex-row md:justify-between">
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2 items-center">
              <span className="web-h-5">SI</span>
              <input
                type="text"
                {...register("si")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-10  rounded-[4px]"
                placeholder="01"
              />
              <input
                type="text"
                {...register("si")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-10  rounded-[4px]"
                placeholder="01"
              />
              <input
                type="text"
                {...register("si")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-10  rounded-[4px]"
                placeholder="01"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Item</span>
              <input
                type="text"
                {...register("item")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] lg:w-[500px] rounded-[4px]"
                placeholder="Auto filled from original invoice"
              />
              <input
                type="text"
                {...register("item")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] lg:w-[500px] rounded-[4px]"
                placeholder="Auto filled from original invoice"
              />
              <input
                type="text"
                {...register("item")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] lg:w-[500px] rounded-[4px]"
                placeholder="Auto filled from original invoice"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Invoice Amount</span>
              <input
                type="text"
                {...register("invoiceAmount")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
              <input
                type="text"
                {...register("invoiceAmount")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
              <input
                type="text"
                {...register("invoiceAmount")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Amount Received</span>
              <input
                type="text"
                {...register("amountReceived")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
              <input
                type="text"
                {...register("amountReceived")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
              <input
                type="text"
                {...register("amountReceived")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Balance Amount</span>
              <input
                type="text"
                {...register("balanceAmount")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
              <input
                type="text"
                {...register("balanceAmount")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:w-[140px] rounded-[4px] placeholder:text-end"
                placeholder="00.00"
              />
              <input
                type="text"
                {...register("balanceAmount")}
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
              className="w-full border border-[#B3E5FC] h-[148px] rounded-[4px] px-2"
            ></textarea>
          </div>
          {/* section 3 right */}
          <div className="flex flex-col w-[430px] gap-2">
            <div className="w-full flex justify-between items-center gap-20">
              <label htmlFor="subtotal" className="web-b-2">
                Subtotal
              </label>
              <input
                type="text"
                name="subtotal"
                id="subtotal"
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
              <label htmlFor="subtotal" className="web-b-2">
                Total Paid
              </label>
              <input
                type="text"
                {...register("totalPaid")}
                id="Total"
                className="w-[236px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2 placeholder:text-end"
                placeholder="00.00"
              />
            </div>
          </div>
        </div>
        {/* section 4 */}
        <div className="w-full flex flex-col md:flex-row justify-center gap-4 md:gap-2 pt-12 pb-3">
          <button className="md:w-[160px] h-12 font-PenumbraSansStd border rounded-[4px] border-[#D8DCE0]  bg-[#F5F5F5] web-h-4 text-[#01407E]">
            Cancel
          </button>
          <button
            type="submit"
            className="md:w-[468px] h-12 font-PenumbraSansStd border rounded-[4px]   bg-main-blue web-h-4 text-white"
          >
            SEND
          </button>
          <button
            type="submit"
            className="md:w-[160px] h-12 font-PenumbraSansStd border rounded-[4px] border-[#D8DCE0]  bg-[#F5F5F5] web-h-4 text-[#01407E]"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewSalesReceiptForm;
