"use client";

import { useForm, Controller } from "react-hook-form";
import { useState } from "react";

enum show{
  Signin = 'Signin',
  ForgetPassword = 'ForgetPassword',
  Otp = 'Otp',
  ChangePW = 'ChangePW',
}

interface ForgetOasswordProps {
  fc : (data: show) => void
};

interface FormValues {
  [key: string]: number | string ;
};


export default function PasswordResetOTP({fc}:ForgetOasswordProps) {
  const { control, handleSubmit, setValue } = useForm();
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  // const [showWindow, setShowWindow] = useState(true);

  const onSubmit = (data: FormValues) => {
    // console.log("OTP Submitted:", Object.values(data).join(""));
    const combineValue =  Object.values(data).join("")
    console.log(combineValue)
    fc(show.ChangePW)
  };

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setValue(`otp${index}`, value);
  };

  // const handleCancel = () => {
  //   setShowWindow(false);
  // }
  return (
    <div className="flex flex-col items-center bg-white shadow-lg p-4 rounded-lg mx-auto max-h-[435px] max-w-[556px] w-full gap-8 relative mt-[10%]">

        <button onClick={()=> fc(show.ChangePW)} className=" absolute top-4 right-4">
            <img src="\icons\cancel.svg" alt="" />
        </button>
        {/* <div className="h-3 w-full"></div> */}
     <div className="flex flex-col gap-2 justify-start max-w-[500px] w-full h-7  mx-auto ">
     <h2 className="h-2b font-PenumbraSansStd align-text-top text-[#AD0505] ">PASSWORD RESET OTP</h2>
     <div className="w-full border-b-[1px] border-[#D8DCE0] "></div>
     </div>
      <div className="flex justify-center gap-3 mx-auto w-full max-w-[420px]">
        {otp.map((_, index) => (
          <Controller
            key={index}
            name={`otp${index}`}
            control={control}
            defaultValue=""
            render={({ field }) => (
              <input
                {...field}
                type="number"
                maxLength={1}
                className="w-20 h-24 rounded-[4px] bg-[#F4F3EF] text-center text-xl no-spinner outline-none "
                onChange={(e) => handleChange(index, e.target.value)}
              />
            )}
          />
        ))}
      </div>
      <div className="text-[#0A0A0A] max-w-[500px] w-full mx-[56px] text-sm text-center">
      If you haven&apos;t received an email in 5 minutes, check your spam, resend or try a different email
      </div>
      <div className="flex justify-between w-full my-4 text-sm">
        <button onClick={()=>{ fc(show.ForgetPassword) } } className="text-[#AD0505] web-l-1 font-PenumbraSansStd flex items-center gap-2">
        <img src="/icons/rightArrow.svg" alt="arrow" className="h-3 w-[7px] rotate-180" />
         <span>CHANGE EMAIL</span>
         </button>
        <button className="text-[#AD0505] web-l-1 font-PenumbraSansStd flex items-center gap-2">
          <span>RESEND</span> 
          <img src="/icons/rightArrow.svg" alt="arrow" className="h-3 w-[7px]" />
          </button>
      </div>
      <button
        className="text-white py-2 px-6 md:h-12 h-9 rounded-[4px] w-full shadow-md bg-g2 font-PenumbraSansStd mb-3"
        onClick={handleSubmit(onSubmit)}
      >
        SUBMIT
      </button>
    </div>
  );
}
