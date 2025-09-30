import FormError from "@/components/form/FormError"
import LoaderBtn from "@/components/form/LoaderBtn"
import { BACKEND_URL_V1 } from "@/lib/constants"
import axios from "axios"
// import { LoaderIcon } from "lucide-react"
// import { useState } from "react"
import {useForm, SubmitHandler} from "react-hook-form"
import { toast } from "react-toastify"

type Inputs = {
  firstName: string
  lastName: string
}

export default function NameFormComponent({setNameForm, client = false }:{setNameForm:()=>void, client?: boolean}) {
  const {
    register,
    handleSubmit,
    // watch,
    formState: {
       errors,
       isSubmitting },
  } = useForm<Inputs>()


  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    console.log(data.firstName);
    const fullName = (data.firstName + " " + data.lastName).toString()
    console.log('fullName---',{fullName});
    // const token = localStorage.getItem('aToken');
    // console.log('aToken---',token);
    try {
      const res = await axios.post( `${BACKEND_URL_V1}/users/update-user-detail`, {fullName});
      if (res.status === 201 || res.status === 200) {
        toast.success("successfully account created");
        console.log(res.data.data)
        return;
      } 
      toast.error(res.data?.data?.message || 'something went wrong' );
    } catch (error) {
      console.log('error',error)
      toast.error('something went wrong')
    }
  };

    return (
      <>
        {/* form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full h-[272px] gap-4 rounded-lg bg-[#FFFFFF] border border-[#E6E6E6] pt-6 pr-9 pb-6 pl-9">
          {/* first name */}
          <div className="flex flex-col w-full h-[72px]">
            <div className="flex w-auto h-auto">
              <label
                htmlFor="firstname"
                className={`w-full whitespace-nowrap web-h-3 hover:cursor-pointer  ${client ? ' text-[#01407E]' : ' text-[#AD0505]'}`}
              >
                First Name
              </label>
              <button
                className="flex items-center w-[73px] h-[23px] gap-[12px] hover:cursor-pointer"
                onClick={() => setNameForm()}
              >
                <span className="w-[45px] h-[23px] web-b-3 text-right align-bottom text-[#0A0A0A]">
                  Cancel
                </span>
                <img
                  src="/icons-svg/SVG-General/Close_2.svg"
                  // src="/icons/cancel.svg"
                  alt="cancel"
                  className="w-[16px] h-[16px]"
                />
              </button>
            </div>
            <input
              type="text"
              {...register("firstName", { required: "First name is required" })}
              id="firstname"
              className=" outline-none border-b w-full h-[28px] gap-[12px]"
            />
            <FormError fieldName={errors.firstName} />
          </div>
          {/* last name */}
          <div className="flex flex-col w-full h-[72px]">
            <label
              htmlFor="lastname"
              className={`w-full whitespace-nowrap  web-h-3 hover:cursor-pointer  ${client ? ' text-[#01407E]' : ' text-[#AD0505]'}`}
            >
              Last Name
            </label>
            <input
              type="text"
              {...register("lastName", { required: "Last name is required" })}
              id="lastname"
              className=" outline-none border-b w-full h-[28px] gap-[12px]"
            />
            <FormError fieldName={errors.lastName} />
          </div>
          {/* button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full h-[48px] gap-1 rounded-lg pt-1  text-white h-2b   text-center align-bottom  ${client ? ' bg-main-blue' : ' bg-main'}`}
          >
            <LoaderBtn isSubmitting={isSubmitting} text="UPDATE" />
          </button>
        </form>
      </>
    );
  }