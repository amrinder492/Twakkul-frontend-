'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import assets from '@/lib/assets';
import SigninForm from '@/components/auth/SigninForm';
import ChangePW from '@/components/auth/ChangePW';
import OTP from '@/components/auth/OTP'
import ForgetPW from '@/components/auth/ForgetPW';

enum show {
    Signin = 'Signin',
    ForgetPassword = 'ForgetPassword',
    Otp = 'Otp',
    ChangePW = 'ChangePW',
}

export default function Page() {

    const [step, setStep] = useState(1);
    const [isShow, setIsShow] = useState<show>(show.Signin);
    // const [forgetPassword, setForgetPassword] = useState(false);
    // const [otpShow, setOtpShow] = useState(false);


    const getDataChild = (data: show): void => {
        // setForgetPassword(data)
        setIsShow(data)
    }
    // const getOTPChild = (data : boolean):void => {
    //     setOtpShow(data)
    // }

    return (
        <div className="flex h-full [calc(100vh-100px)] w-full relative">
            <button
                onClick={() => { if (step >= 2) { setStep(step - 1); } }}
                className="absolute w-[9px] h-[18px] top-[14px] left-[19px]">
                <img src={assets.leftArrow} alt="left-arrow" className='w-full h-full' />
            </button>

            {/* Left Section */}
            <div className="w-1/2 max-lg:w-2/5  h-auto min-h-screen bg-main flex flex-col items-center justify-center text-white py-[72px] gap-[72px]">
                <Link href={'/'}>
                    <div className=" h-[72px] w-[360px] mx-auto">
                        <Image
                            className="w-full h-full"
                            src={assets.logo}
                            alt="logo"
                        />
                    </div>
                </Link>
                <p className="text-[24px] tracking-[0.02em] text-center leading-[40px] w-full max-w-[360px] hori-c ">Intelligent Real Estate Investing Driven by Data</p>
            </div>

            {/* Right Section */}
            <div className="w-1/2 max-lg:w-3/5 max-h- [1024px] h-full min-h-screen py-9 max-lg:py-5 px-[64px] flex flex-col justify-center xl:justify-between gap-5 xl:gap-9 bg-white">
                {/* first */}
                <div className="h-7 text-center max-xl:hidden block"></div>

                {/* second */}
                <div className="h-full w-full mx-auto max-h- [690px] max-w-[500px] xl:pt-6 ">

                    {isShow == show.Signin && <SigninForm
                        fc={getDataChild} />}
                    {(isShow == show.ForgetPassword || isShow == show.Otp) && <div className="">
                        <ForgetPW
                            fc={getDataChild}
                        />
                    </div>}
                    {isShow == show.Otp && <div className="lg:min-h-[550px] m-auto top-0 fixed left-0 right-0 mx-auto w-full h-full bg-[#1d1d1d19]">
                        <OTP fc={getDataChild} />
                    </div>}
                    {isShow == show.ChangePW && <ChangePW />}

                </div>

                {/* thrid */}
                <div className="text-center leading-[27px] text-[17px] mt -5">
                    Don’t Have an Account? <Link href="/sign-up" className="text-[#AD0505] font-">Sign Up For Free</Link>
                </div>
            </div>

        </div>
    );
}


// absolute top-0 z-[110]