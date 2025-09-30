"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, LoaderIcon } from "lucide-react";
import Link from "next/link";
import axios from "axios";
import { BACKEND_URL_V1 } from "@/lib/constants";
import { toast } from "react-toastify";
// import { json } from "stream/consumers";
import { useRouter } from "next/navigation";
// import Link from 'next/link';
// import Image from 'next/image';
// import assets from '@/lib/assets';

type FormData = {
  email: string;
  password: string;
};

enum show {
  Signin = "Signin",
  ForgetPassword = "ForgetPassword",
  Otp = "Otp",
  ChangePW = "ChangePW",
}

interface SignInProps {
  fc: (data: show) => void;
}

const SigninForm = ({ fc }: SignInProps) => {
  const [showPassword, setShowPassword] = useState(false);
  // const [step, setStep] = useState(1);
  const { register, handleSubmit } = useForm<FormData>();
  const [loading, setLoading] = useState(false);
  const router = useRouter()

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    console.log(data);
    try {
        const res = await axios.post(`${BACKEND_URL_V1}/users/login`, data);
        const result = res.data?.data;
        console.log(res.data);
        if (res.status === 200) {
            localStorage.setItem("rToken", JSON.stringify(result?.refreshToken));
            localStorage.setItem("aToken", JSON.stringify(result?.accesToken));
            localStorage.setItem("user", JSON.stringify(result?.userData));
            toast.success(result?.message || "Login successful");
            setLoading(false)
            router.push('/')
            return;
        }
        if  (res.status !== 200) {
            setLoading(false)
            toast.error(res.data.data?.message || 'something went wrong' )
        }
        setLoading(false)
        return;
    } catch (error) {
        setLoading(false);
      if (axios.isAxiosError(error)) {
        console.log("error", error);
        toast.error(error?.response?.data?.message || 'something went wrong');
    }else {
        toast.error('something went wrong');
    }
    }
  };
  return (
    <div className="xl:pb-[82px] max-h-[531px] h-full flex flex-col justify-between ">
      <div className="space-y-6">
        <div className="text-[24px] h-6 leading-[28px] tracking-[1%] text-center web-h-0">
          Welcome Back
        </div>
        {/* Form */}
        <form
          className="flex flex-col gap-5 xl:gap-9"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="">
            <label
              htmlFor="email"
              className="text-[17px] text-[#0A0A0A] leading-[27px] pl-1"
            >
              Email
            </label>
            <input
              {...register("email", {required: true})}
              type="email"
              className="w-full p-3 border rounded-lg mt-1 outline-none h-10 xl:h-12"
            />
          </div>

          <div className="relative flex flex-col gap-4 md:gap-9">
            <div className="">
              <label
                htmlFor="password"
                className="text-[17px] text-[#0A0A0A] leading-[27px] pl-1 "
              >
                Password
              </label>
              <input
                {...register("password", {required: true})}
                type={showPassword ? "text" : "password"}
                className="w-full p-3 border rounded-lg mt-1 outline-none h-10 xl:h-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-10 p-1 text-gray-500 outline-none border-none"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <button
              type="button"
              onClick={() => fc(show.ForgetPassword)}
              className="text-[#AD0505] text-center"
            >
              Forgot Password?
            </button>
            {/* Terms & Conditions */}
            <div className="text-center text-[15px] mt-4">
              By Clicking <span className="">‘Sign Up’</span> You Are Agreeing
              to Our{" "}
              <div className="">
                <Link
                  href={"/profile/termsOfUse"}
                  className="text-[#AD0505] cursor-pointer"
                >
                  Terms of Use
                </Link>{" "}
                and{" "}
                <Link
                  href={"/profile/privacyPolicy"}
                  className="text-[#AD0505] cursor-pointer"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>

            {/* Submit Button */}
            <div className="w-full flex justify-center">
              <button
                type="submit"
                disabled={loading}
                className="md:w-[180px] w-32 h-10 md:h-[56px] text-main rounded-[30px] bg-[linear-gradient(90deg,_#6A0303_0%,_#AD0505_70%,_#CE0606_100%)] mx-auto font-PenumbraSansStd h-2b shadow-[0px_4px_8px_0px_#0000001F]"
              >
                {loading ? (
                  <LoaderIcon className="animate-[rotate_3s_linear_infinite] mx-auto" />
                ) : (
                  "Submit"
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SigninForm;
