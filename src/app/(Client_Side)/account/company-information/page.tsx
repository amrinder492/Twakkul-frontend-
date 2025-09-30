"use client";
import React from "react";
import { useState } from "react";
import NameFormComponent from "@/components/profileForms/personalInformationForms/NameFormComponent";
import AddressFormComponent from "@/components/profileForms/personalInformationForms/AddressFormComponent";
import EmailForm from "@/components/profileForms/personalInformationForms/EmailForm";
import PhoneForm from "@/components/profileForms/personalInformationForms/PhoneForm";
import EmailOtpComponent from "@/components/profileForms/personalInformationForms/EmailOtpComponent";
import PhoneOtpComponent from "@/components/profileForms/personalInformationForms/PhoneOtpComponent";
import WebsiteForm from "@/components/profileForms/personalInformationForms/WebsiteForm";
import { useForm, SubmitHandler } from "react-hook-form";
import axios from "axios";
import { BACKEND_URL_V1 } from "@/lib/constants";
import { toast } from "react-toastify";
import LoaderBtn from "@/components/form/LoaderBtn";

type Inputs = {
  about: string;
};

enum ShowForm {
  nameForm = "nameForm",
  addressForm = "addressForm",
  emailForm = "emailForm",
  phoneForm = "phoneForm",
  emailOtp = "emailOtp",
  phoneOtp = "phoneOtp",
  website = "website",
}
const Page = () => {
  const [formState, setFormState] = useState<ShowForm | null>();

  const toggle = (key: ShowForm) => {
    // setFormState(prev => ({ ...prev, [key]: !prev[key] }));
    setFormState((prev) => (prev === key ? null : key));
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    console.log(data);
    try {
      const res = await axios.post( `${BACKEND_URL_V1}/users/update-user-detail`, {...data} );
      if (res.status === 201 || res.status === 200) {
        toast.success("successfully account updated");
        console.log(res.data.data)
        reset();
        return;
      } 
      toast.error(res.data?.data?.message || 'something went wrong' );
    } catch (error) {
      console.log('error',error)
      toast.error('something went wrong')
    }
  };

  // const [nameFormActive, setNameFormActive] = useState(false);
  // const [addressFormActive, setAddressFormActive] = useState(false);
  // const [emailFormActive, setEmailFormActive] = useState(false);
  // const [phoneFormActive, setPhoneFormActive] = useState(false);
  const [emailOtp, setEmailOtp] = useState(false);
  const [phoneOtp, setPhoneOtp] = useState(false);

  // function setNameForm() {
  //   setNameFormActive(!nameFormActive);
  // }

  // function setAddressForm() {
  //   setAddressFormActive(!addressFormActive);
  // }

  // function setEmailForm() {
  //   setEmailFormActive(!emailFormActive);
  // }

  // function setPhoneForm() {
  //   setPhoneFormActive(!phoneFormActive);
  // }

  function emailOtpClick() {
    setEmailOtp(!emailOtp);
  }

  function phoneOtpClick() {
    setPhoneOtp(!phoneOtp);
  }

  return (
    <div className="bg-[#F4F3EF] w-full border-1p px-3 sm:px-10 lg:px-[72px] py-4 sm:py-8 lg:py-12 lg:pt-10 flex-c gap-6 ">
      <div className="flex-c w-full h-fit gap-2">
        <span className="h-2b text-[#01407E] h-fit">Company Information</span>
        <div className="border-05p w-full"></div>
      </div>

      <div className="flex flex-col w-full h-auto gap-2">
        {formState === ShowForm.nameForm ? (
          <NameFormComponent
            client={true}
            setNameForm={() => toggle(ShowForm.nameForm)}
          />
        ) : (
          <div className="flex flex-col border w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px]">
            <div className="flex flex-col w-full h-[36px] gap-[8px]">
              <div
                className="h-[28px] w-full flex justify-between gap-[12px] hover:cursor-pointer"
                onClick={() => toggle(ShowForm.nameForm)}
              >
                <span className="web-h-3">Full Name</span>
                <img
                  src="/icons/edit.svg"
                  alt="edit"
                  className="h-[24px] w-[24px]"
                />
              </div>
              <div className="w-full border border-[#D8DCE0]"></div>
            </div>
            <span className="h-[27px] w-full font-SeoulNamsan web-b-2">
              Real Estate Developer
            </span>
          </div>
        )}
        {formState === ShowForm.addressForm ? (
          <AddressFormComponent
            setAddressForm={() => toggle(ShowForm.addressForm)}
            client={true}
          />
        ) : (
          <div className=" flex flex-col border w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px]">
            <div className=" flex flex-col w-full h-[36px] gap-[8px]">
              <div
                className="h-[28px] w-full flex justify-between gap-[12px] hover:cursor-pointer"
                onClick={() => toggle(ShowForm.addressForm)}
              >
                <span className="web-h-3">Address</span>
                <img
                  src="/icons/edit.svg"
                  alt="edit"
                  className="h-[24px] w-[24px]"
                />
              </div>
              <div className="w-full border border-[#D8DCE0]"></div>
            </div>
            <span className="h-[27px] w-full font-SeoulNamsan web-b-2">
              2202 La Plage Tower, Dubai, UAE
            </span>
          </div>
        )}

        {formState === ShowForm.phoneForm ? (
          <PhoneForm
            setPhoneForm={() => toggle(ShowForm.phoneForm)}
            // phoneOtpClick={()=> toggle(ShowForm.phoneForm)}
            phoneOtpClick={() => phoneOtpClick()}
            client={true}
          />
        ) : (
          <div className=" flex flex-col border w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px]">
            <div className=" flex flex-col w-full h-[36px] gap-[8px]">
              <div
                className="h-[28px] w-full flex justify-between gap-[12px] hover:cursor-pointer"
                onClick={() => toggle(ShowForm.phoneForm)}
              >
                <span className="web-h-3">Phone Number</span>
                <img
                  src="/icons/edit.svg"
                  alt="edit"
                  className="h-[24px] w-[24px]"
                />
              </div>
              <div className="w-full border border-[#D8DCE0]"></div>
            </div>
            <span className="h-[27px] w-full font-SeoulNamsan web-b-2">
              +971 ** *****43
            </span>
          </div>
        )}

        {formState === ShowForm.emailForm ? (
          <EmailForm
            setEmailForm={() => toggle(ShowForm.emailForm)}
            emailOtpClick={phoneOtpClick}
            client={true}
          />
        ) : (
          <div className=" flex flex-col border w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px]">
            <div className=" flex flex-col w-full h-[36px] gap-[8px]">
              <div
                className="h-[28px] justify-between w-full flex gap-[12px] hover:cursor-pointer"
                onClick={() => toggle(ShowForm.emailForm)}
              >
                <span className="web-h-3">Email</span>
                <img
                  src="/icons/edit.svg"
                  alt="edit"
                  className="h-[24px] w-[24px]"
                />
              </div>
              <div className="w-full border border-[#D8DCE0]"></div>
            </div>
            <span className="h-[27px] w-full font-SeoulNamsan web-b-2">
              s**********@gmail.com
            </span>
          </div>
        )}

        {formState === ShowForm.website ? (
          <WebsiteForm
            setWebsiteForm={() => toggle(ShowForm.website)}
            client={true}
          />
        ) : (
          <div className=" flex flex-col border w-full h-[123px] gap-[16px] p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px]">
            <div className=" flex flex-col w-full h-[36px] gap-[8px]">
              <div
                className="h-[28px] w-full flex justify-between gap-[12px] hover:cursor-pointer"
                onClick={() => toggle(ShowForm.website)}
              >
                <span className="web-h-3">Website</span>
                <img
                  src="/icons/edit.svg"
                  alt="edit"
                  className="h-[24px] w-[24px]"
                />
              </div>
              <div className="w-full border border-[#D8DCE0]"></div>
            </div>
            <span className="h-[27px] w-full font-SeoulNamsan web-b-2">
              www.company.com
            </span>
          </div>
        )}
      </div>

      {/* <div className="w-full flex-c gap-2">
                {info.map((e, i) => {
                    return <div key={i} className="flex-c border w-full h-[123px] gap-4 p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px] md:h-auto max-md:p-[20px_24px_16px_24px] md:gap-3">
                        <div className="flex flex-col w-full justify-between h-[36px] gap-[8px] md:h-auto md:gap-[6px]">
                            <div className="h-[28px] w-full flex justify-between gap-[12px] hover:cursor-pointer md:h-auto md:gap-[8px]">
                                <span className="web-h-3">{e.label}</span>
                                <img
                                    src="/icons/edit.svg"
                                    alt="edit"
                                    className="h-[24px] w-[24px] md:h-[20px] md:w-[20px]"
                                />
                            </div>
                            <div className="w-full border-05p"></div>
                        </div>
                        <span className="h-[27px] w-full font-SeoulNamsan">
                            {e.placeholder}
                        </span>
                    </div>
                })}
            </div> */}

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex-c w-full h-fit gap-2 mt-4">
          <span className="h-2b text-[#01407E]">About</span>
          <div className="border-05p w-full"></div>
        </div>

        <div className="w-full flex-c gap-2">
          <p className="web-b-2 text-0a">
            Tell your potential buyers about your products and services. Include
            what your company does, its history, strengths, achievements and
            mission.
          </p>

          <div className="w-full relative web-b-2">
            <textarea
              placeholder="Type Here"
              {...register("about")}
              className="w-full h-full min-h-[200px] md:min-h-[400px]  outline-none py-5 px-9 rounded-[4px] border-1p bg-white "
            ></textarea>
            <img
              src="/icons/edit.svg"
              alt="edit"
              className="h-[24px] w-[24px] md:h-[20px] md:w-[20px] absolute top-5 right-9"
            />
            <h5 className="absolute bottom-5 right-9 text-[#01407E]">750</h5>
          </div>
        </div>

        <button 
        disabled={isSubmitting}
        className="w-full h-12 rounded-lg p-1 bg-main-blue text-center shadow-[0px_4px_8px_0px_#0000001F] h-2b  text-[#FFE6E6] flex items-center justify-center !font-PenumbraSansStd">
          
          <LoaderBtn isSubmitting={isSubmitting} text='Save' />
        </button>
      </form>

      {/* email otp component */}
      {emailOtp && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setEmailOtp(false)}
        >
          <EmailOtpComponent emailOtpClick={emailOtpClick} client={true} />
        </div>
      )}

      {/* phone otp component */}
      {phoneOtp && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setPhoneOtp(false)}
        >
          <PhoneOtpComponent phoneOtpClick={phoneOtpClick} client={true} />
        </div>
      )}
    </div>
  );
};

export default Page;
