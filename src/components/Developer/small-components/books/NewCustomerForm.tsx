import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  customerType: string;
  title: string;
  firstName: string;
  lastName: string;
  suffix: string;
  companyName: string;
  email: string;
  mobileCountryCode: number;
  mobile: number;
  landlineCountryCode: number;
  landline: number;
  tradeLicenseNo: string;
  issuingAuthority: string;
  reraApprovalNo: string;
  escrowAccount: string;
  vatNumber: string;
  taxNumber: string;
  propertyNo: string;
  propertyfloor: number;
  buildingName: string;
  streetRoad: string;
  districtArea: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  shippingAddress: string;
};

const NewCustomerForm = () => {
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
      {/* heading */}
      <div className="flex flex-col w-full gap-2 pt-4">
        <span className=" h-2b text-[#01407E]">New Customer</span>
        <div className="w-full border border-[#D8DCE0]"></div>
      </div>
      {/* main */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col w-full h-auto max-h-[559px] overflow-auto no-scrollbar"
      >
        <div className="w-full h-auto flex gap-[72px] flex-nowrap">
          {/* left side */}
          <div className="flex flex-col min-w-[460px] gap-4 pt-5">
            {/* customer type */}
            <div className="flex justify-between w-[396px] h-[27px]">
              <span className="web-b-2">Customer Type</span>
              <div className="flex gap-[2px] items-center">
                <input
                  type="radio"
                  {...register("customerType")}
                  value="private investor"
                  className="w-[16px] h-[16px] accent-[#0259B0]"
                />
                <span className="web-b-2">Private Investor</span>
              </div>
              <div className="flex gap-[2px] items-center">
                <input
                  type="radio"
                  {...register("customerType")}
                  value="business"
                  className="w-[16px] h-[16px] accent-[#0259B0]"
                />
                <span className="web-b-2">Business</span>
              </div>
            </div>

            {/* contact info */}
            <div className="w-full flex flex-col gap-2">
              {/* contact */}
              <div className="w-full flex justify-between">
                <span className="web-b-2">Contact</span>
                <div className="flex flex-col gap-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      {...register("title")}
                      className="w-[56px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                      placeholder="Title"
                    />
                    <input
                      type="text"
                      {...register("firstName")}
                      className="w-[256px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                      placeholder="First Name"
                    />
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      {...register("lastName")}
                      className="w-[245px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                      placeholder="Last Name"
                    />
                    <input
                      type="text"
                      {...register("suffix")}
                      className="w-[67px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                      placeholder="Suffix"
                    />
                  </div>
                </div>
              </div>
              {/* company name */}
              <div className="w-full flex items-center justify-between">
                <span className="web-b-2">Company Name</span>
                <input
                  type="text"
                  {...register("companyName")}
                  className="w-[320px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                />
              </div>
              {/* email */}
              <div className="w-full flex items-center justify-between">
                <span className="web-b-2">Email</span>
                <input
                  type="email"
                  {...register("email")}
                  className="w-[320px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                />
              </div>
              {/* mobile */}
              <div className="w-full flex items-center justify-between">
                <span className="web-b-2">Mobile/Cell</span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    {...register("mobileCountryCode")}
                    className="w-[64px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                    placeholder="+"
                  />
                  <input
                    type="tel"
                    {...register("mobile")}
                    className="w-[248px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
              </div>
              {/* landline */}
              <div className="w-full flex items-center justify-between">
                <span className="web-b-2">Landline</span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    {...register("landlineCountryCode")}
                    className="w-[64px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                    placeholder="+"
                  />
                  <input
                    type="number"
                    {...register("landline")}
                    className="w-[248px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
              </div>
            </div>

            {/* billing address */}
            <div className="w-full flex flex-col gap-4 pt-5">
              <span className="w-full h-7 web-h-2">Billing Address</span>
              <div className="w-full gap-2 flex flex-col">
                {/* property */}
                <div className="w-full flex justify-between">
                  <span className="web-b-2">Property</span>
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                      <input
                        type="number"
                        {...register("propertyNo")}
                        className="w-[156px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                        placeholder="Number"
                      />
                      <input
                        type="text"
                        {...register("propertyfloor")}
                        className="w-[156px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                        placeholder="Floor"
                      />
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        {...register("buildingName")}
                        className="w-[320px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                        placeholder="Building Name"
                      />
                    </div>
                  </div>
                </div>
                {/* street/road */}
                <div className="w-full flex items-center justify-between">
                  <span className="web-b-2 font-SeoulNamsan">Street Road</span>
                  <input
                    type="text"
                    {...register("streetRoad")}
                    className="w-[320px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
                {/* district/area */}
                <div className="w-full flex items-center justify-between">
                  <span className="web-b-2 font-SeoulNamsan">
                    District/Area
                  </span>
                  <input
                    type="text"
                    {...register("districtArea")}
                    className="w-[320px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
                {/* city */}
                <div className="w-full flex items-center justify-between">
                  <span className="web-b-2 font-SeoulNamsan">City</span>
                  <input
                    type="text"
                    {...register("city")}
                    className="w-[320px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
                {/* Province */}
                <div className="w-full flex items-center justify-between">
                  <span className="web-b-2 font-SeoulNamsan">Province</span>
                  <input
                    type="text"
                    {...register("province")}
                    className="w-[320px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
                {/* postal code */}
                <div className="w-full flex items-center justify-between">
                  <span className="web-b-2 font-SeoulNamsan">Postal Code</span>
                  <input
                    type="text"
                    {...register("postalCode")}
                    className="w-[320px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
                {/* Country */}
                <div className="w-full flex items-center justify-between">
                  <span className="web-b-2 font-SeoulNamsan">Province</span>
                  <input
                    type="text"
                    {...register("country")}
                    className="w-[320px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
              </div>
            </div>
            {/* shipping address */}
            <div className="w-full flex justify-between py-5">
              <span className="web-h-2 font-SeoulNamsan pt-[6px]">Shipping Address</span>
              <div className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  {...register("shippingAddress")}
                  value="Same as the Billing Address"
                  className="w-5 h-5"
                />
                <span className="web-b-1 font-SeoulNamsan pt-1">
                  Same as the Billing Address
                </span>
              </div>
            </div>
          </div>
          {/* right side */}
          <div className="flex flex-col min-w-[460px] gap-4 pt-5">
            {/* legal info */}
            <div className="w-full flex flex-col gap-4">
              <div className="w-full items-center flex h-[28px] gap-2">
                <span className="web-h-2 font-SeoulNamsan">
                  Legal Information
                </span>
                <span className="web-b-3 text-[#717375]">
                  For Business Customers Only
                </span>
              </div>
              <div className="w-full flex-col flex gap-2">
                <div className="w-full flex justify-between">
                  <span className="web-b-2 font-SeoulNamsan">
                    Trade License No.
                  </span>
                  <input
                    type="text"
                    {...register("tradeLicenseNo")}
                    className="w-[292px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
                <div className="w-full flex justify-between">
                  <span className="web-b-2 font-SeoulNamsan">
                    Issuing Authority
                  </span>
                  <input
                    type="text"
                    {...register("issuingAuthority")}
                    className="w-[292px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
                <div className="w-full flex justify-between">
                  <span className="web-b-2 font-SeoulNamsan">
                    RERA Approval No.
                  </span>
                  <input
                    type="text"
                    {...register("reraApprovalNo")}
                    className="w-[292px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
                <div className="w-full flex justify-between">
                  <span className="web-b-2 font-SeoulNamsan">
                    Escrow Account
                  </span>
                  <input
                    type="text"
                    {...register("escrowAccount")}
                    className="w-[292px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
                <div className="w-full flex justify-between">
                  <span className="web-b-2 font-SeoulNamsan">VAT Number</span>
                  <input
                    type="text"
                    {...register("vatNumber")}
                    className="w-[292px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
                <div className="w-full flex justify-between">
                  <span className="web-b-2 font-SeoulNamsan">Tax Number</span>
                  <input
                    type="text"
                    {...register("taxNumber")}
                    className="w-[292px] h-[44px] border border-[#B3E5FC] rounded-[4px] px-3 text-[#0A0A0A] outline-none"
                  />
                </div>
              </div>
            </div>
            {/* documents */}
            <div className="w-full flex flex-col gap-4 py-5">
              <span className="web-h-2">Documents</span>
              <div className="w-full flex flex-col gap-6">
                <div className="flex w-full justify-between">
                  <div className="flex w-[266px] justify-between">
                    <span className="web-b-2">Trade License</span>
                    <div className="flex gap-2">
                      <img
                        src="/icons/tick.svg"
                        alt="tick"
                        className="w-6 h-6"
                      />
                      <span className="web-b-2">Uploaded</span>
                    </div>
                  </div>
                  <img src="/icons/edit.svg" alt="edit" />
                </div>
                <div className="flex w-[248px] justify-between">
                  <span className="web-b-2">RERA Approval</span>
                  <div className="flex gap-2">
                    <img
                      src="/icons/upload.svg"
                      alt="upload"
                      className="w-6 h-6"
                    />
                    <span className="web-b-2 text-[#717375]">Upload</span>
                  </div>
                </div>
                <div className="flex w-[248px] justify-between">
                  <span className="web-b-2">Escrow Account</span>
                  <div className="flex gap-2">
                    <img
                      src="/icons/upload.svg"
                      alt="upload"
                      className="w-6 h-6 cursor-pointer"
                    />
                    <span className="web-b-2 text-[#717375]">Upload</span>
                  </div>
                </div>
                <div className="flex w-[248px] justify-between">
                  <span className="web-b-2">VAT Certificate</span>
                  <div className="flex gap-2">
                    <img
                      src="/icons/upload.svg"
                      alt="upload"
                      className="w-6 h-6 cursor-pointer"
                    />
                    <span className="web-b-2 text-[#717375]">Upload</span>
                  </div>
                </div>
                <div className="flex w-[248px] justify-between">
                  <span className="web-b-2">Tax Certificate</span>
                  <div className="flex gap-2">
                    <img
                      src="/icons/upload.svg"
                      alt="upload"
                      className="w-6 h-6 cursor-pointer"
                    />
                    <span className="web-b-2 text-[#717375]">Upload</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center w-full h-auto pt-12 pb-3 gap-2">
          <button
            type="submit"
            className=" font-PenumbraSansStd flex justify-center items-center web-h-4 text-[#01407E] w-[160px] h-12 rounded-[4px] border border-[#D8DCE0] bg-[#F5F5F5]"
          >
            CANCEL
          </button>
          <button
            type="submit"
            className="web-h-4 bg-main-blue  rounded-[4px] border border-[#D8DCE0] text-white"
          >
            SAVE
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewCustomerForm;
