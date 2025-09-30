import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  category: string,
  type: string,
  assetName:string,
  property: string,
  purchaseDate: string,
  warrentyExpiry:string,
  costPrice:string,
  currentValue:string,
  disposalValue:string,
  startDate: string,
  method:string,
  percentage:string,
  frequency:string,
  computation:string,
  notes:string,
};

const NewAssetForm = () => {
  const [category, setCategory] = useState(false);
  const [type, setType] = useState(false);
  const [property, setProperty] = useState(false);
  const [method, setMethod] = useState(false);
  const [percentage, setPercentage] = useState(false);
  const [frequency, setFrequency] = useState(false);
  const [computation, setComputation] = useState(false);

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
          <span className=" h-2b text-[#01407E]">New Asset</span>
          <div className="flex gap-1">
            <span className="link-1 text-[#717375] pt-[2px]">Reference</span>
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
          <div className="md:w-[460px] w-auto flex flex-col gap-2 py-5">
            <div className=" flex justify-between">
              <label htmlFor="contract" className="web-b-2 font-SeoulNamsan">
                Category
              </label>
              <div className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-2 py-2 gap-2"
                  onClick={() => setCategory(!category)}
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
            </div>

            <div className="flex justify-between">
              <label htmlFor="contract" className="web-b-2 font-SeoulNamsan">
                Type
              </label>
              <div className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-2 py-2 gap-2"
                  onClick={() => setType(!type)}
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
              <label htmlFor="assetName" className="web-b-2 font-SeoulNamsan">
                Asset Name
              </label>
              <input
                type="text"
                id="assetName"
                {...register("assetName")}
                className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>

            <div className="flex justify-between">
              <label htmlFor="property" className="web-b-2 font-SeoulNamsan">
                Property
              </label>
              <div className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-2 py-2 gap-2"
                  onClick={() => setProperty(!property)}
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
          <div className="md:w-[460px] w-auto flex flex-col gap-2 py-5">
            <div className="w-full flex items-center justify-between">
              <label
                htmlFor="purchase-date"
                className="web-b-2 font-SeoulNamsan"
              >
                Purchase Date
              </label>
                <div className="relative h-11 flex w-full justify-end md:max-w-[292px] cursor-pointer">
                <input
                  type="date"
                  {...register("purchaseDate")}
                  id="purchase-date"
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
                htmlFor="warranty-expiry"
                className="web-b-2 font-SeoulNamsan"
              >
                Warranty Expiry
              </label>
                <div className="relative h-11 flex w-full justify-end md:max-w-[292px] cursor-pointer">
                <input
                  type="date"
                  {...register("warrentyExpiry")}
                  id="warrenty-expiry"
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
          </div>
        </div>
        {/* section 2 */}
        <div className="w-full flex gap-[72px] flex-col md:flex-row justify-between py-6">
          {/* left */}
          <div className="flex flex-col md:w-[460px] w-auto gap-2">
            <span className="web-h-2">Value</span>
            <div className="w-full flex items-center justify-between gap-2">
              <label htmlFor="costPrice" className="web-b-2 font-SeoulNamsan">
                Cost Price
              </label>
              <input
                type="text"
                id="costPrice"
                {...register("costPrice")}
                className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>
            <div className="w-full flex items-center justify-between gap-2">
              <label
                htmlFor="currentValue"
                className="web-b-2 font-SeoulNamsan"
              >
                Current Value
              </label>
              <input
                type="text"
                id="currentValue"
                {...register("currentValue")}
                className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>
            <div className="w-full flex items-center justify-between gap-2">
              <label
                htmlFor="disposalValue"
                className="web-b-2 font-SeoulNamsan"
              >
                Disposal Value
              </label>
              <input
                type="text"
                id="disposalValue"
                {...register("disposalValue")}
                className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]"
              />
            </div>
          </div>
          {/* right */}
          <div className="flex flex-col md:w-[460px] w-auto gap-2">
            <span className="web-h-2">Depreciation</span>
            <div className="w-full flex items-center justify-between gap-2">
              <label htmlFor="start-date" className="web-b-2 font-SeoulNamsan">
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
            <div className=" flex justify-between">
              <label htmlFor="method" className="web-b-2 font-SeoulNamsan">
                Method
              </label>
              <div className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-3 py-2 gap-2"
                  onClick={() => setMethod(!method)}
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
            </div>
            <div className=" flex justify-between">
              <label htmlFor="percentage" className="web-b-2 font-SeoulNamsan">
              Percentage
              </label>
              <div className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-3 py-2 gap-2"
                  onClick={() => setPercentage(!percentage)}
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
            </div>
            <div className=" flex justify-between">
              <label htmlFor="frequency" className="web-b-2 font-SeoulNamsan">
              Frequency
              </label>
              <div className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-3 py-2 gap-2"
                  onClick={() => setFrequency(!frequency)}
                >
                  <img
                    src="/icons/arrowDown.svg"
                    alt="arrowDown"
                    className="w-[10px] h-[10px]"
                  />
                </button>
              </div>
            </div>
            <div className=" flex justify-between">
              <label htmlFor="computation" className="web-b-2 font-SeoulNamsan">
              Computation
              </label>
              <div className="w-[292px] h-[44px] border border-[#B3E5FC] px-2 outline-none rounded-[4px]">
                <button
                  type="button"
                  className="inline-flex w-full items-center h-11 justify-end px-3 py-2 gap-2 "
                  onClick={() => setComputation(!computation)}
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
        </div>
        {/* section 3 */}
        <div className="md:w-full flex flex-col gap-2">
            <span className="web-h-2">Notes</span>
            <textarea
              {...register("notes")}
              id="notes"
              className="w-full border border-[#B3E5FC] h-[148px] rounded-[4px] outline-none px-2"
            ></textarea>
          </div>
          {/* section 4 */}
          <div className="w-full flex flex-col md:flex-row justify-center gap-4 md:gap-2 pt-12 pb-3">
          <button
            type="submit"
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

export default NewAssetForm;
