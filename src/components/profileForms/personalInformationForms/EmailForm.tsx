export default function EmailForm({setEmailForm, emailOtpClick, client=false}:{setEmailForm:()=>void, emailOtpClick:()=>void, client?:boolean}) {
    return (
      <div className="flex flex-col w-full h-auto gap-4 rounded-lg bg-white border border-[#E6E6E6] pt-6 pr-9 pb-6 pl-9">
        <div className="flex flex-col w-full h-[72px] gap-[22px]">
          <div className="flex w-full h-[28px] gap-[12px]">
            <label
              htmlFor="email"
              className={`w-full whitespace-nowrap ${client?"text-[#01407e]":"text-[#AD0505]"}  font-seoul-namsan web-h-3`}
            >
              Email
            </label>
            <div
              className="flex w-[73px] h-[23px] gap-[12px] hover:cursor-pointer items-center"
              onClick={() => setEmailForm()}
            >
              <span className="w-[45px] h-[23px] font-SeoulNamsan web-b-3 ">
                Cancel
              </span>
              <img
                src="/icons-svg/SVG-General/Close_2.svg"
                alt="cancel"
                className="w-[16px] h-[16px]"
              />
            </div>
          </div>
          <input
            type="text"
            name="email"
            id="email"
            className=" outline-none border-b w-full"
          />
        </div>
        <span
          className="w-full h-fit web-b-2 "
        >
          We&apos;ll send you a one-time token (OTP)&apos; to the email address
          above to make sure everything is working properly.
        </span>
        <button
          type="submit"
          className={`w-full h-[48px] gap-1 rounded-lg pt-1 ${client?"bg-main-blue":"bg-main"} text-white font-penumbra-sans h-2b`}
          onClick={() => emailOtpClick()}
        >
          UPDATE
        </button>
      </div>
    );
  }