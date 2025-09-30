export default function DeactivateForm({getDeactivateForm, clientSide=false}:{getDeactivateForm:()=>void, clientSide?:boolean}) {
    return (
      <div className="flex flex-col w-full h-[560px] gap-4 rounded-lg border border-[#E6E6E6] bg-white pt-6 pr-9 pb-6 pl-9">
        <div className="flex w-auto h-auto">
          <label
            htmlFor="currentpassword"
            className={`w-full whitespace-nowrap ${clientSide?"text-[#01407E]":"text-[#AD0505]"} font-seoul-namsan font-normal text-[17px] leading-[28px] tracking-[0.01em] align-bottom hover:cursor-pointer`}
          >
            Current Password
          </label>
          <div
            className="flex w-[73px] h-[23px] gap-[12px] hover:cursor-pointer"
            onClick={() => getDeactivateForm()}
          >
            <span className="w-[45px] h-[23px] font-SeoulNamsan web-b-3">
              Cancel
            </span>
            <img
              src="/icons/cancel.svg"
              alt="cancel"
              className="w-[16px] h-[16px]"
            />
          </div>
        </div>

        <span className="w-full font-SeoulNamsan web-b-2">
          If you wish to take a break, you can deactivate your account rather
          than completely delete it. When you deactivate, we remove your live
          listings from the platform, making them no longer available; however,
          all of your information and activity on Twakkul is saved and can be
          viewed at any time. To reactivate your account, simply log back in at
          any time.
        </span>

        <button
          type="submit"
          className={`w-full h-[48px] gap-1 rounded-lg pt-1 ${clientSide?"bg-main-blue":"bg-g2"} text-white h-2b font-SeoulNamsan`}
        >
          Confirm Deactivation
        </button>

        <span className="w-full font-SeoulNamsan web-b-2">
          If you delete your account, you will no longer be able to access it
          and will lose any activity, search and messaging history, as well as
          documents and data about any properties you have purchased through
          Twakkul.
          <br /> We delay deletion for a few days after it is requested. If you
          log back into your Twakkul account during this period, your deletion
          request will be revoked.
          <br /> Copies of some materials (such as log records) may stay in our
          database, but they are not linked to personal identifiers.
        </span>

        <button
          type="submit"
          className={`w-full h-[48px] gap-1 rounded-lg pt-1 ${clientSide?"bg-main-blue":"bg-g2"} text-white h-2b font-SeoulNamsan`}
        >
          Confirm Deletion
        </button>
      </div>
    );
  }