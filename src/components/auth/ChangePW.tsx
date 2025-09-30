'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
// import Link from 'next/link';
// import Image from 'next/image';
// import assets from '@/lib/assets';

type FormData = {
    newPassword: string;
    confirmPassword: string;
};


const ChangePW = () => {
    const [showPassword, setShowPassword] = useState(false);
    // const [step, setStep] = useState(1);
    const { register, handleSubmit } = useForm<FormData>();


    const onSubmit = (data: FormData) => {
        console.log(data);
        alert('lklkllklk')
    };
    return (
        <div className="lg:pb-[82px] max-h-[531px] h-full flex flex-col justify-between ">
            <div className="space-y-6">

                <div className="web-h-0 text-center ">
                Change Password
                </div>
                {/* Form */}
                <form className="flex flex-col gap-5 xl:gap-9" onSubmit={handleSubmit(onSubmit)}>

                    {/* <div className="">
                        <label htmlFor="newPassword" className='text-[17px] text-[#0A0A0A] leading-[27px] pl-1'>Email</label>
                        <input {...register("newPassword")} type="email" className="w-full p-3 border rounded-lg mt-1 outline-none h-10 xl:h-12" />
                    </div> */}

                    <div className=" flex flex-col gap-9">
                        <div className="relative">
                            <label htmlFor="newPassword" className='text-[17px] text-[#0A0A0A] leading-[27px] pl-1 '>New Password</label>
                            <input
                                {...register("newPassword")}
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
                        </div>

                        <div className="relative">
                            <label htmlFor="confirmPassword" className='text-[17px] text-[#0A0A0A] leading-[27px] pl-1 '>Reconfirm New Password</label>
                            <input
                                {...register("confirmPassword")}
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
                        </div>

                        {/* Terms & Conditions */}
                        <div className="text-center text-[15px] mt-4">
                            By Clicking <span className="">‘Sign Up’</span> You Are Agreeing to Our{" "}
                            <div className="">
                                <Link href={'/profile/termsOfUse'} className="text-[#AD0505] cursor-pointer">Terms of Use</Link> and{" "}
                                <Link href={'/profile/privacyPolicy'} className="text-[#AD0505] cursor-pointer">Privacy Policy</Link>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="w-full flex justify-center">
                            <button
                                type="submit"
                                className="w-[180px] h-[56px] text-main h-2b rounded-[30px] bg-[linear-gradient(90deg,_#6A0303_0%,_#AD0505_70%,_#CE0606_100%)] shadow-[0px_4px_8px_0px_#0000001F] mx-auto ">
                                Submit
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ChangePW
