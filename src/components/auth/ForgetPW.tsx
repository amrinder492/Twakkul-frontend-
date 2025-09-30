'use client';

// import { useState } from 'react';
import { useForm } from 'react-hook-form';
// import { Eye, EyeOff } from 'lucide-react';
// import Link from 'next/link';
// import Image from 'next/image';
// import assets from '@/lib/assets';

type FormData = {
    email: string;
    password: string;
};

enum show{
    Signin = 'Signin',
    ForgetPassword = 'ForgetPassword',
    Otp = 'Otp',
    ChangePW = 'ChangePW',
}

interface ForgetOasswordProps {
    fc : (data: show ) => void
}

const ForgetPW = ({ fc }:ForgetOasswordProps) => {
    // const [showPassword, setShowPassword] = useState(false);
    // const [step, setStep] = useState(1);
    const { register, handleSubmit } = useForm<FormData>();


    const onSubmit = (data: FormData) => {
        console.log(data);
        alert('lklkllklk')
        fc(show.Otp)
    };
    return (
        <div className="lg:pb-[82px] max-h-[531px] h-full flex flex-col justify-between ">
            <div className="flex flex-col gap-[30px]">

                <div className="h-6 text-center web-h-0 align-bottom hori-c text-0a ">
                Reset Password
                </div>
                <div className="h-[60px] text-center text-[17px] leading-[27px] text-[#0A0A0A] tracking-[-0.25%]">
                Enter the email address associated with your account and we’ll send you an code to reset your password.
                </div>
                {/* Form */}
                <form className="flex flex-col gap-5 xl:gap-9" onSubmit={handleSubmit(onSubmit)}>

                    <div className="">
                        <label htmlFor="email" className='text-[17px] text-[#0A0A0A] leading-[27px] pl-1'>Email</label>
                        <input {...register("email")} type="email" className="w-full p-3 border rounded-lg mt-1 outline-none h-10 xl:h-12" />
                    </div>

                    <div className=" flex flex-col gap-9">

                        {/* <div className="relative">
                            <label htmlFor="password" className='text-[17px] text-[#0A0A0A] leading-[27px] pl-1 '>Password</label>
                            <input
                                {...register("password")}
                                type={showPassword ? 'text' : 'password'}

                                className="w-full p-3 border rounded-lg mt-1 outline-none h-10 xl:h-12"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-10 p-1 text-gray-500"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div> */}

                        <button type='button' onClick={()=> fc(show.Signin) } className="text-[#AD0505] h-[27px] text-center flex justify-center items-center gap-3">
                        <img src='\icons\leftArrowRed.svg' alt="left-arrow"  />
                        Back to Sign In
                        </button>

                        {/* Terms & Conditions */}
                        <div className="text-center text-[15px] mt-4">
                            By Clicking <span className="">‘Sign Up’</span> You Are Agreeing to Our{" "}
                            <div className="">
                                <span className="text-[#AD0505] cursor-pointer">Terms of Use</span> and{" "}
                                <span className="text-[#AD0505] cursor-pointer">Privacy Policy</span>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="w-full flex justify-center">
                            <button
                                type="submit"
                                className="md:w-[180px] w-32 h-10 md:h-[56px] text-main rounded-[30px] bg-[linear-gradient(90deg,_#6A0303_0%,_#AD0505_70%,_#CE0606_100%)] mx-auto font-PenumbraSansStd h-2b shadow-[0px_4px_8px_0px_#0000001F] align-bottom hori-c ">
                                Submit  
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ForgetPW
