import assets from '@/lib/assets'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const page = () => {
    return (
        <div>
            <div className="w-full  h-dvh bg-main flex flex-col items-center justify-center text-white py-[72px] gap-[96px]">
                <div className="w-full flex flex-col items-center justify-between gap-9">
                    <div className=" h-[60px] md:h-[72px] xl:h-[100px] w-[360px] mx-auto">
                        <Image
                            className="w-full h-full"
                            src={assets.logo}
                            alt="logo"
                        />
                    </div>
                    <p className="text-2xl max-sm:px-3 md:text-[28px] tracking-[0.02em] text-center  leading-[28px] md:leading-[112px] w-full max-w-[1040px] text-[#FFE6E6] align-bottom hori-c">
                        Intelligent Real Estate Investing Driven by Data
                    </p>
                </div>
                <div className="w-[365px] h-[111px] flex-c justify-between">

                    {/* Sign in Button */}
                    <Link href={'/sign-in'} className="w-full flex justify-center">
                        <button
                            type="submit"
                            className="w-[150px] md:w-[180px] h-11 md:h-12 text-main rounded-[32px] bg-[#6A0303] mx-auto font-PenumbraSansStd text-base md:text-[18px] leading-[22px] tracking-[0.1em]">
                            Sign in
                        </button>
                    </Link>
                    <div className="text-center  mt -5">
                        Don’t Have an Account? <Link href="/sign-up" className="text-[#F6C676] web-b-1">Sign Up For Free</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default page
