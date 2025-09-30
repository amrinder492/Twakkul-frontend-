"use client";
import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import DefaultDistanceForm from "@/components/profileForms/settings/DefaultDistanceForm";
import CurrencyComponent from "@/components/profileForms/settings/CurrencyComponent";
import DefaultSizeForm from "@/components/profileForms/settings/DefaultSizeForm";
import { ToggleInterface } from "@/lib/types";

type Inputs = {
  general:string;
  offPlan:string;
  secondry:string;
  portfolio:string;
  referrals:string;
  paymentAndCredits:string;
  helpAndSupport:string;
  promotions:string;
  inAppSoundsVibration:string;
  inAppSoundsVibrations:string;
};

function Settings({clientSide = false}: {clientSide?: boolean}) {
  const [isCurrencyActive, setIsCurrencyActive] = useState(false);

  const {
    register,
    handleSubmit,
    // watch,
    // formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    defaultValues:{
      
    }
  });

  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);

  function getCurrencyComponent() {
    setIsCurrencyActive(!isCurrencyActive);
  }

  const configToggleButton: ToggleInterface[] = [
    {
      id: 1,
      title: "General",
      name: "general",
      buttons: [
        { id: 1, title: "All notifications" },
        { id: 2, title: "Unseen notifications" },
      ],
    },
    {
      id: 2,
      title: "Off Plan",
      name: "offPlan",
      buttons: [
        { id: 1, title: "When a new property is added" },
        { id: 2, title: "When you make an enquiry" },
        { id: 3, title: "When you reserve a unit" },
        { id: 4, title: "When someone reserves a unit" },
        { id: 5, title: "When a listing is modified" },
        { id: 6, title: "When a property is sold out " },
      ],
    },
    {
      id: 3,
      title: "Secondary",
      name: "secondry",
      buttons: [
        { id: 1, title: "When a new property is added" },
        { id: 2, title: "When you make an enquiry" },
        { id: 3, title: "When you reserve a unit" },
        { id: 4, title: "When someone reserves a unit" },
        { id: 5, title: "When a listing is modified" },
        { id: 6, title: "When a listing price is updated" },
        { id: 7, title: "When a listing is sold / removed" },
      ],
    },
    {
      id: 4,
      title: "Portfolio",
      name: "portfolio",
      buttons: [
        { id: 1, title: "When you receive a reply to your enquiry" },
        { id: 2, title: "Property purchase updates" },
        {
          id: 3,
          title: "When you receive a message for the property you’re selling",
        },
      ],
    },
    {
      id: 5,
      title: "Referrals",
      name: "referrals",
      buttons: [
        { id: 1, title: "When your referral signs up" },
        { id: 2, title: "When a referral buys" },
        { id: 3, title: "When a referral makes a referral" },
        { id: 4, title: "When a referral’s referral buys" },
        { id: 5, title: "Commission account balance updates" },
      ],
    },
    {
      id: 6,
      title: "Payment and Credits",
      name: "paymentAndCredits",
      buttons: [
        { id: 1, title: "When you link a bank card" },
        { id: 2, title: "When you buy credits" },
        { id: 3, title: "When you use credits" },
        { id: 4, title: "When your credits run out" },
      ],
    },
    {
      id: 7,
      title: "Help and Support",
      name: "helpAndSupport",
      buttons: [
        { id: 1, title: "Progress Updates" },
        { id: 2, title: "When you receive a reply from us" },
      ],
    },
    {
      id: 8,
      title: "Promotions",
      name: "promotions",
      buttons: [{ id: 1, title: "News and promotions from us" }],
    },
    {
      id: 9,
      title: "In App Sounds / Vibrations",
      name: "inAppSoundsVibration",
      buttons: [
        { id: 1, title: "Notification sounds" },
        { id: 2, title: "Notification vibration effects" },
      ],
    },
    {
      id: 10,
      title: "In App Sounds / Vibrations",
      name: "inAppSoundsVibrations",
      buttons: [{ id: 1, title: "Receive notifications while using Twakkul" }],
    },
  ];

  return (
    <>
      {/* Settings component */}
      <div className="flex flex-col border w-full h-auto gap-6 py-10 px-[72px]">
        {isCurrencyActive && (
          <div
            className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
            onClick={() => setIsCurrencyActive(false)}
          >
            <CurrencyComponent getCurrencyComponent={getCurrencyComponent} clientSide={clientSide} onClose={() => setIsCurrencyActive(false)}/>
          </div>
        )}

        {/* settings */}
        <div className="flex flex-col w-full gap-2">
          <span className={`w-full font-PenumbraSansStd h-2b ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'} `}>
            Settings
          </span>
          <div className="border w-full text-[#D8DCE0]"></div>
        </div>
        <div className="flex flex-col w-full h-[618px] gap-[8px]">
          <div className="flex flex-col w-full h-[123px] gap-4 rounded border border-[#E6E6E6] bg-[#FFFFFF] p-[24px_36px_20px_36px]">
            <div className="flex flex-col w-full h-[36px] gap-[8px]">
              <div className="flex w-full h-[28px] gap-[12px]">
                <span className="w-full h-[28px] font-SeoulNamsan web-h-3">
                  Default Language
                </span>
              </div>
              <div className="w-full border border-[#D8DCE0]"></div>
            </div>
            <span className="w-full h-[27px] font-SeoulNamsan web-b-2">
              English
            </span>
          </div>
          <div className="flex flex-col w-full h-[123px] gap-4 rounded border border-[#E6E6E6] bg-[#FFFFFF] p-[24px_36px_20px_36px]">
            <div className="flex flex-col w-full h-[36px] gap-[8px]">
              <div className="flex w-full h-[28px] gap-[12px]">
                <span className="w-full h-[28px] font-SeoulNamsan web-h-3">
                  Default Currency
                </span>
                <img
                  src="/icons/edit.svg"
                  alt="edit"
                  className="h-[24px] w-[24px] hover:cursor-pointer" 
                  onClick={() => getCurrencyComponent()}
                />
              </div>
              <div className="w-full border border-[#D8DCE0]"></div>
            </div>
            <span className="w-full h-[27px] font-SeoulNamsan web-b-2">
              AED Arab Emirate Dirhams
            </span>
          </div>

          {/* default distance */}
          <DefaultDistanceForm clientSide= {clientSide} />

          {/* default size */}
          <DefaultSizeForm clientSide= {clientSide}/>
        </div>

        {/* notifications */}
        <div className="flex flex-col w-full gap-2 mt-6">
          <span className={`w-full font-PenumbraSansStd text-[18px] h-2b   ${clientSide ? 'text-[#01407E]' : 'text-[#AD0505]'} `}>
            Notifications
          </span>
          <div className="border w-full text-[#D8DCE0]"></div>
        </div>
        {configToggleButton.map((value) => {
          const fieldName = value.name as keyof Inputs;
          return(
          <form
            onChange={handleSubmit(onSubmit)}
            key={value.id}
            className="flex h-auto flex-col w-full gap-[20px] border p-[24px_36px_20px_36px] bg-[#FFFFFF] rounded-[4px]"
          >
            <div className="flex flex-col w-full h-auto gap-5">
              <div className="flex flex-col gap-2 w-full">
                <span className="w-full font-SeoulNamsan web-h-3">
                  {value.title}
                </span>
                <div className="w-full border border-[#D8DCE0]"></div>
              </div>


              {value.buttons.map((name) => (
                <div className="flex w-full h-[28px] gap-[12px]" key={name.id}>
                  <label
                    htmlFor={`${value.name+name.id}`} //combined value.name + id of button to get unique id
                    className="flex items-center px-1 w-[64px] h-[28px] rounded-full bg-gray-400 relative shadow-inner ring-1 ring-inset ring-gray-500/5"
                  >
                    <input
                      type="checkbox"
                      {...register(`${fieldName}`)}
                      value={name.title}
                      id={`${value.name+name.id}`} //combined value.name + id of button to get unique id
                      className="w-full h-full sr-only peer"
                    />
                    <span className="absolute right-2 text-white text-sm inline peer-checked:hidden font-sf-pro font-[590] text-[15px]">
                      No
                    </span>
                    <span className="absolute left-2 text-white text-sm hidden peer-checked:inline font-sf-pro font-[590] text-[15px]">
                      Yes
                    </span>
                    <span className={`w-[22px] h-[22px] absolute rounded-full peer-checked:left-9 shadow-[0px_0px_18px_0px_#00000014]    ${clientSide ? ' bg-[#01407E]' : ' bg-[#AD0505]'} `}></span>
                  </label>
                  <span className="w-full h-[28px] font-seoul-namsan font-normal text-[17px] text-[#313131] leading-[27px] tracking-[-0.25%]">
                    {name.title}
                  </span>
                </div>
              ))}
            </div>
          </form>
        )})}
      </div>
    </>
  );
}

export default Settings;
