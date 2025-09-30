"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, LoaderIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import assets from "@/lib/assets";
import { toast } from "react-toastify";
import axios from "axios";
import { BACKEND_URL_V1 } from "@/lib/constants";
import { useRouter } from "next/navigation";
// import { Upload } from "lucide-react";

type FormData = {
  fullName: string;
  email: string;
  password: string;
  referralCode?: string;
  role: string;
  govId: string;
  frontFile: FileList | null;
  backFile: FileList | null;
  passportFile: FileList | null;
};

export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>();
  const router = useRouter();

  const selectedUserType = watch("role");
  const frontFile = watch("frontFile");
  const backFile = watch("backFile");
  const passportFile = watch("passportFile");

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    console.log(data);
    if (!data.passportFile || !data.frontFile || !data.backFile) {
      setLoading(false);
      return toast.error("atleast one file is required");
    }
    const formData = new FormData();

    const payload = {
      fullName: data.fullName,
      email: data.email,
      role: data.role,
      password: data.password,
      govId: data.govId,
      referralCode: data.referralCode || null,
    };

    formData.append("userData", JSON.stringify(payload));

    //files
    if (data.frontFile && data.frontFile.length > 0) {
      formData.append("frontFile", data.frontFile[0]);
    }
    if (data.backFile && data.backFile.length > 0) {
      formData.append("backFile", data.backFile[0]);
    }
    if (data.passportFile && data.passportFile.length > 0) {
      formData.append("passportFile", data.passportFile[0]);
    }

    try {
      const res = await axios.post(
        `${BACKEND_URL_V1}/users/register`,
        formData
      );
      if (res.status === 201) {
        toast.success("successfully account created");
        router.push("/sign-in");
        setLoading(false);
        return;
      } else {
        setLoading(false);
        toast.error(res.data.data.message || 'something went wrong');
        return;
      }
    } catch (error) {
      setLoading(false);
      if (axios.isAxiosError(error)) {
        console.log("error", error);
        toast.error(`${error?.response?.data?.message as string}` || 'something went wrong');
      }
    }
  };

  return (
    <div className="flex  max-h-[1024px] h-full w-full">
      <button
        onClick={() => {
          if (step >= 2) {
            setStep(step - 1);
          }
        }}
        className="absolute w-[9px] h-[18px] top-[14px] left-[19px]"
      >
        <img
          src={assets.leftArrow}
          alt="left-arrow"
          className="w-full h-full"
        />
      </button>

      {/* Left Section */}
      <div className="w-1/2 max-lg:w-2/5 max-h-full max-h-[10 24px] bg-g2 flex flex-col items-center justify-center text-white py-[72px] gap-[72px]">
        <Link href={"/"} className=" h-[72px] w-[360px] mx-auto">
          <Image className="w-full h-full" src={assets.logo} alt="logo" />
        </Link>
        <p className="web-b-0 text-center  w-full max-w-[400px] hori-c text-ff ">
          Intelligent Real Estate Investing Driven by Data
        </p>
      </div>

      {/* Right Section */}
      <div className="w-1/2 max-lg:w-3/5 max-h-[1024px] h-full py-9 max-lg:py-5 px-[64px] flex flex-col justify-between gap-9 bg-white">
        {/* first */}
        <div className="h-7 text-center max-lg:hidden"></div>

        {/* second */}
        <div className="h-full w-full mx-auto max-h- [690px] max-w-[500px] pt-6 ">
          {/* // Steps */}
          <div className="h-24 text-center w-fit mx-auto z-20">
            <div className="flex h-6 items-center justify-center mt-2 mx-auto max-w-[500px] cursor-pointer  pb-[36px]">
              <div
                className={` h-6 w-6 bg-[#CE0606] text-main rounded-full mx-1 border-2 border-[#6A0303] pb-[1px] z-20 duration-200  ${
                  step !== 1 && "!h-3 !w-3 "
                }`}
              >
                {step === 1 && "1"}
              </div>
              <div className="w-8 my-auto -mx-2 h-[2px] bg-[#6A0303] z-10"></div>
              <div
                className={` h-6 w-6 bg-[#CE0606] text-main rounded-full mx-1 border-2 border-[#6A0303] pb-[1px] z-20 duration-200  ${
                  step !== 2 && "!h-3 !w-3"
                }`}
              >
                {step === 2 && "2"}
              </div>
              <div className="w-8 my-auto -mx-2 h-[2px] bg-[#6A0303] z-10"></div>
              <div
                className={` h-6 w-6  bg-[#CE0606] text-main rounded-full mx-1 border-2 border-[#6A0303] pb-[1px] z-20 duration-200  ${
                  step !== 3 && "!h-3 !w-3 "
                }`}
              >
                {step === 3 && "3"}
              </div>
            </div>
          </div>

          {/* // forms */}
          <div className="pt- 4 max- pb-[82px] max-h-[514px] flex flex-col justify-between">
            <div className="space-y-6">
              <div className="h-6 text-center web-h-0 text-00">
                {step === 1 && "Let's get started"}
                {step === 2 && "Which best describes you?"}
                {step === 3 && "Verification"}
              </div>

              {/* Form */}
              <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                {step === 1 && (
                  <>
                    <div className="">
                      <label
                        htmlFor="fullName"
                        className="text-[17px] text-[#0A0A0A] leading-[27px] pl-1"
                      >
                        Full Name
                      </label>
                      <input
                        {...register("fullName", {
                          required: "Full Name is required",
                        })}
                        type="text"
                        className="w-full xl:p-3 border rounded-lg mt-1 outline-none h-10 xl:h-12"
                      />
                      {errors.fullName && (
                        <span className=" text-[#6A0303]">
                          {errors.fullName.message}
                        </span>
                      )}
                    </div>

                    <div className="">
                      <label
                        htmlFor="email"
                        className="text-[17px] text-[#0A0A0A] leading-[27px] pl-1"
                      >
                        Email
                      </label>
                      <input
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Invalid email",
                          },
                        })}
                        type="email"
                        className="w-full p-3 border rounded-lg mt-1 outline-none h-10 xl:h-12"
                      />
                    </div>

                    <div className="relative">
                      <div className="">
                        <label
                          htmlFor="password"
                          className="text-[17px] text-[#0A0A0A] leading-[27px] pl-1 "
                        >
                          Password
                        </label>
                        <input
                          {...register("password", {
                            required: true,
                            minLength: {
                              value: 8,
                              message: "Password must be at least 8 characters",
                            },
                            maxLength: {
                              value: 20,
                              message: "Password must be at least 8 characters",
                            },
                          })}
                          type={showPassword ? "text" : "password"}
                          className="w-full p-3 border rounded-lg mt-1 outline-none h-10 xl:h-12"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-10 p-1 text-gray-500"
                        >
                          {!showPassword ? (
                            <EyeOff size={20} />
                          ) : (
                            <Eye size={20} />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="">
                      <label
                        htmlFor="referralCode"
                        className="text-[17px] text-[#0A0A0A] leading-[27px] pl-1 flex gap-2"
                      >
                        Referral Code
                        <img src="\icons\info.svg" alt="info-icon" />
                      </label>
                      <input
                        {...register("referralCode")}
                        type="text"
                        className="w-full p-3 border rounded-lg mt-1 outline-none h-10 xl:h-12"
                      />
                    </div>
                  </>
                )}

                {/* 2nd step form */}

                {step === 2 && (
                  <div className="max-h-[360px] w-full">
                    {/* <h3 className="text-lg text-gray-900 pl-1">Which best describes you?</h3> */}
                    <div className="grid grid-cols-1 gap-6 mt -2">
                      {[
                        "Individual Investor",
                        "Property Developer",
                        "Real Estate Executive",
                        "Real Estate Brokerage",
                      ].map((option) => (
                        <button
                          type="button"
                          key={option}
                          className={`w-full h-[72px] bg-[#F4F3EF] border-[#E6E6E6] border py-3 px-6 text-[17px] leading-[27px] shadow-[0px_4px_8px_0px_#0000001F] text-center text-[#0A0A0A] rounded-lg transition-all hover:border-black
                       ${selectedUserType === option && "bg-[#fffefb]"}
                    `}
                          onClick={() => setValue("role", option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* // thrid step */}
                {/* Government ID / Passport Number */}
                {step === 3 && (
                  <div className="flex flex-col gap-7">
                    <div className="max-h-20">
                      <label className="block rounded-[4px] mb-1 web-b-2 text-0a">
                        Government ID / Passport Number
                      </label>
                      <input
                        {...register("govId")}
                        type="text"
                        className="w-full h-12 p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    {/* // Upload Section */}
                    <p className="text-[19px] leading-[27px] text-[#AD0505]">
                      Upload one of the below documents
                    </p>

                    <div className="grid grid-cols-2 gap-6 mt-4 max-h-[147px] ">
                      {/* Government ID Upload */}
                      <div className="flex flex-col justify-between h-full max-h-[108px">
                        <p className="text-gray-600 mb-1">Government ID</p>

                        <label className="w-full flex justify-center gap-3 items-center p-3 border border-gray-300 rounded-lg cursor-pointer shadow-[0px_0px_18px_0px_#00000014]">
                          Front
                          <img
                            src={
                              (frontFile?.length as number) > 0
                                ? "/icons/tick.svg"
                                : "/icons/upload.svg"
                            }
                            alt="upload-icon"
                          />
                          <input
                            type="file"
                            {...register("frontFile")}
                            className="hidden"
                          />
                        </label>

                        <label className="w-full flex justify-center gap-3 items-center p-3 border border-gray-300 rounded-lg mt-2 cursor-pointer shadow-[0px_0px_18px_0px_#00000014]">
                          Back
                          <img
                            src={
                              (backFile?.length as number) > 0
                                ? "/icons/tick.svg"
                                : "/icons/upload.svg"
                            }
                            alt="upload-icon"
                          />
                          <input
                            type="file"
                            {...register("backFile")}
                            className="hidden"
                          />
                        </label>
                      </div>

                      {/* Passport Upload */}
                      <div>
                        <p className="text-gray-600 mb-1">Passport</p>
                        <label className="w-full flex justify-center gap-3 items-center p-3 border border-gray-300 rounded-lg cursor-pointer shadow-[0px_0px_18px_0px_#00000014]">
                          Main Page
                          <img
                            src={
                              (passportFile?.length as number) > 0
                                ? "/icons/tick.svg"
                                : "/icons/upload.svg"
                            }
                            alt="upload-icon"
                          />
                          <input
                            type="file"
                            {...register("passportFile")}
                            className="hidden "
                          />
                        </label>
                      </div>
                    </div>

                    {/* Terms & Conditions */}
                    <div className="text-center text-[15px] mt-4">
                      By Clicking <span className="">‘Sign Up’</span> You Are
                      Agreeing to Our{" "}
                      <div className="">
                        <span className="text-[#AD0505] cursor-pointer">
                          Terms of Use
                        </span>{" "}
                        and{" "}
                        <span className="text-[#AD0505] cursor-pointer">
                          Privacy Policy
                        </span>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-[180px] h-[56px] text-main rounded-[30px] bg-[linear-gradient(90deg,_#6A0303_0%,_#AD0505_70%,_#CE0606_100%)] mx-auto h-2b text-ff align-bottom hori-c font-PenumbraSansStd shadow-[0px_4px_8px_0px_#0000001F]"
                    >
                      {loading ? (
                        <LoaderIcon className="animate-[rotate_3s_linear_infinite] mx-auto" />
                      ) : (
                        "Submit"
                      )}
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* // Next Button */}
          <div className="w-fit mx-auto ">
            <button
              onClick={() => (step < 3 ? setStep(step + 1) : "")}
              className={`w-[180px] h-[56px] text-[#FFE6E6] rounded-[30px] -z-50 h-2b font-PenumbraSansStd shadow-[0px_4px_8px_0px_#0000001F]  ${
                step < 3
                  ? "bg-[linear-gradient(90deg,_#6A0303_0%,_#AD0505_70%,_#CE0606_100%)] z-50"
                  : "hidden"
              }`}
            >
              {step < 3 && "Next"}
            </button>
          </div>
        </div>

        {/* thrid */}
        <div className="text-center leading-[27px] text-[17px] mt-5">
          Already Have an Account?{" "}
          <Link href="/sign-in" className="text-[#AD0505] font-">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
