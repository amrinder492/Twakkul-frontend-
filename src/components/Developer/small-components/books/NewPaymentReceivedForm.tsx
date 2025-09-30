import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  dateCreated: string;
  name: string;
  contractNo: string;
  paymentMode: string;
  invoiceNo: string;
  dueDate: string;
  dateReceived: string;
  transferRcpt: string;
  invoiceAmount: string;
  amountReceived: number;
  balanceAmount: string;
  notes: string;
  totalInvoicedTd: string;
  totalPaidTd: string;
  adjustment: string;
  totalOutstandingTd: string;
};

const NewPaymentReceivedForm = () => {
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
      className=" absolute overflow-hidden flex flex-col w-auto max-w-[1064px] max-h-[660px] h-auto rounded-[16px] px-9 py-7 bg-white rounded-4"
      onClick={(e) => e.stopPropagation()}
    >
      {/* heading section */}
      <div className="flex flex-col w-full pt-4 gap-2">
        <div className="w-full flex justify-between">
          <span className=" h-2b text-[#01407E]">New Payment Received</span>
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
              <div className="relative h-11 flex  w-full justify-end max-w-[320px] cursor-pointer">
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
              <label htmlFor="name" className="web-b-2 font-SeoulNamsan">
                Name
              </label>
              {/* dropdown */}
              <div className="relative w-[320px] h-11 border rounded-[4px] border-[#B3E5FC]">
                <button
                  className="flex justify-end items-center w-full h-full px-4"
                  onClick={() =>
                    setOpenDropdown(openDropdown === "name" ? null : "name")
                  }
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>

                {/* dropdown values */}
                {openDropdown === "name" && (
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
              <div className="relative w-[320px] h-11 border rounded-[4px] border-[#B3E5FC]">
                <button
                  className="flex justify-end items-center w-full h-full px-4"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "contactNo" ? null : "contactNo"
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
                {openDropdown === "contactNo" && (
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
                htmlFor="paymentReceived"
                className=" whitespace-nowrap web-b-2 font-SeoulNamsan"
              >
                Payment Mode
              </label>
              {/* dropdown */}
              <div className="relative w-[292px] h-11 border rounded-[4px] border-[#B3E5FC]">
                <button
                  className="flex justify-end items-center w-full h-full px-4"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "paymentMode" ? null : "paymentMode"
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
                {openDropdown === "paymentMode" && (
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
        <div className="w-full flex flex-col py-12">
          <div className="flex flex-col md:gap-0 gap-2 justify-between md:flex-row md:justify-between">
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Invoice No.</span>
              <input
                type="text"
                defaultValue="1234567890"
                {...register("invoiceNo")}
                className="text-end border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:max-w-[131px] placeholder:text-end rounded-[4px]"
                // placeholder="123456780"
              />
              <input
                type="text"
                defaultValue="1234567890"
                {...register("invoiceNo")}
                className="text-end border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:max-w-[131px] placeholder:text-end rounded-[4px]"
                // placeholder="123456780"
              />
              <input
                type="text"
                defaultValue="1234567890"
                {...register("invoiceNo")}
                className="text-end border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:max-w-[131px] placeholder:text-end rounded-[4px]"
                // placeholder="123456780"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Due Date</span>
              <div className="relative h-11 flex w-full justify-end md:max-w-[131px] cursor-pointer">
                <input
                  type="date"
                  {...register("dueDate")}
                  id="due-date"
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
              <div className="relative h-11 flex w-full justify-end md:max-w-[131px] cursor-pointer">
                <input
                  type="date"
                  {...register("dueDate")}
                  id="due-date"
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
              <div className="relative h-11 flex w-full justify-end md:max-w-[131px] cursor-pointer">
                <input
                  type="date"
                  {...register("dueDate")}
                  id="due-date"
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
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Date Received</span>
              <div className="relative h-11 flex w-full justify-end md:max-w-[131px] cursor-pointer">
                <input
                  type="date"
                  {...register("dateReceived")}
                  id="date-Received"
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
              <div className="relative h-11 flex w-full justify-end md:max-w-[131px] cursor-pointer">
                <input
                  type="date"
                  {...register("dateReceived")}
                  id="date-Received"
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
              <div className="relative h-11 flex w-full justify-end md:max-w-[131px] cursor-pointer">
                <input
                  type="date"
                  {...register("dateReceived")}
                  id="date-Received"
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
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Transfer Rcpt</span>
              <label className="cursor-pointer border border-[#B3E5FC] justify-between h-11 px-2 flex items-center w-[292px] md:max-w-[131px] bg-white text-gray-700 rounded-[4px]">
                Upload
                <img src="/icons/upload.svg" alt="upload" className="w-5 h-5" />
                <input
                  type="file"
                  {...register("transferRcpt")}
                  className="hidden"
                />
              </label>
              <label className="cursor-pointer border border-[#B3E5FC] justify-between h-11 px-2 flex items-center w-[292px] md:max-w-[131px] bg-white text-gray-700 rounded-[4px]">
                Upload
                <img src="/icons/upload.svg" alt="upload" className="w-5 h-5" />
                <input
                  type="file"
                  {...register("transferRcpt")}
                  className="hidden"
                />
              </label>
              <label className="cursor-pointer border border-[#B3E5FC] justify-between h-11 px-2 flex items-center w-[292px] md:max-w-[131px] bg-white text-gray-700 rounded-[4px]">
                Upload
                <img src="/icons/upload.svg" alt="upload" className="w-5 h-5" />
                <input
                  type="file"
                  {...register("transferRcpt")}
                  className="hidden"
                />
              </label>
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Invoice Amount</span>
              <input
                type="text"
                defaultValue="00.00"
                {...register("invoiceAmount")}
                className="text-end border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:max-w-[140px] placeholder:text-end rounded-[4px]"
                placeholder="00.00"
              />
              <input
                type="text"
                defaultValue="00.00"
                {...register("invoiceAmount")}
                className="text-end border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:max-w-[140px] placeholder:text-end rounded-[4px]"
                placeholder="00.00"
              />
              <input
                type="text"
                defaultValue="00.00"
                {...register("invoiceAmount")}
                className="text-end border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:max-w-[140px] placeholder:text-end rounded-[4px]"
                placeholder="00.00"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Amount Received</span>
              <input
                type="text"
                {...register("amountReceived")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:max-w-[140px] placeholder:text-end rounded-[4px]"
                placeholder="00.00"
              />
              <input
                type="text"
                {...register("amountReceived")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:max-w-[140px] placeholder:text-end rounded-[4px]"
                placeholder="00.00"
              />
              <input
                type="text"
                {...register("amountReceived")}
                className="border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:max-w-[140px] placeholder:text-end rounded-[4px]"
                placeholder="00.00"
              />
            </div>
            <div className="w-auto flex md:flex-col justify-between md:justify-normal gap-2">
              <span className="web-h-5">Balance Amount</span>
              <input
                type="text"
                defaultValue="00.00"
                {...register("balanceAmount")}
                className="text-end border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:max-w-[140px] placeholder:text-end rounded-[4px]"
                placeholder="00.00"
              />
              <input
                type="text"
                defaultValue="00.00"
                {...register("balanceAmount")}
                className="text-end border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:max-w-[140px] placeholder:text-end rounded-[4px]"
                placeholder="00.00"
              />
              <input
                type="text"
                defaultValue="00.00"
                {...register("balanceAmount")}
                className="text-end border border-[#B3E5FC] h-11 px-2 outline-none w-[292px] md:max-w-[140px] placeholder:text-end rounded-[4px]"
                placeholder="00.00"
              />
            </div>
          </div>
        </div>
        {/* section 3 */}
        <div className="w-full flex justify-between items-end gap-8 flex-col md:flex-row">
          {/* section 3 left */}
          <div className="md:w-[478px] flex flex-col gap-2">
            <span className="web-h-2">Notes</span>
            <textarea
              {...register("notes")}
              id="notes"
              className="w-full border border-[#B3E5FC] h-[148px] rounded-[4px] px-2 outline-none"
            ></textarea>
          </div>
          {/* section 3 right */}
          <div className="flex flex-col w-[496px] gap-2 ">
            <div className="w-full flex justify-between items-center gap-20">
              <label htmlFor="totalInvoicedTD" className="web-b-2">
                Total Invoiced TD
              </label>
              <input
                type="text"
                defaultValue="00.00"
                {...register("totalInvoicedTd")}
                id="totalInvoicedTD"
                className="text-end w-[236px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2 placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className="w-full flex justify-between items-center gap-20">
              <label htmlFor="totalPaidTD" className="web-b-2">
                Total Paid TD
              </label>
              <input
                type="text"
                defaultValue="00.00"
                {...register("totalPaidTd")}
                id="totalPaidTD"
                className="text-end w-[236px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2 placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className="w-full flex justify-between items-center gap-20">
              <label htmlFor="Adjustments" className="web-b-2">
                Adjustments
              </label>
              <input
                type="text"
                defaultValue="00.00"
                {...register("adjustment")}
                id="Adjustments"
                className="text-end min-w-[236px] h-11 border border-[#B3E5FC] rounded-[4px] outline-none px-2 placeholder:text-end"
                placeholder="00.00"
              />
            </div>
            <div className="w-full flex justify-between items-center gap-20">
              <label htmlFor="totalOutstandingTd" className="web-b-2">
                Total Outstanding TD
              </label>
              <input
                type="text"
                defaultValue="00.00"
                {...register("totalOutstandingTd")}
                id="totalOutstandingTd"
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
            className="md:w-[300px] h-12 font-PenumbraSansStd border rounded-[4px] border-[#D8DCE0]  bg-main-blue text-white web-h-4"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewPaymentReceivedForm;
