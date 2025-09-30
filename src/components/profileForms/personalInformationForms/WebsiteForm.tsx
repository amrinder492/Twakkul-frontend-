import LoaderBtn from "@/components/form/LoaderBtn";
import { BACKEND_URL_V1 } from "@/lib/constants";
import axios from "axios";
import { useForm, SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";

type Inputs = {
  website: string;
};

export default function WebsiteForm({setWebsiteForm, client=false}:{setWebsiteForm:()=>void,  client?:boolean}) {
  
  const {
      register,
      handleSubmit,
      formState: { isSubmitting },
    } = useForm<Inputs>();
  
    const onSubmit: SubmitHandler<Inputs> = async (data) => {
      console.log(data); 
      try {
      const res = await axios.post( `${BACKEND_URL_V1}/users/update-user-detail`, {...data} );
      if (res.status === 201 || res.status === 200) {
        toast.success("successfully account updated");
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
      <form  onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full h-auto gap-4 rounded-lg bg-white border border-[#E6E6E6] pt-6 pr-9 pb-6 pl-9">
        <div className="flex flex-col w-full h-[72px] gap-4 ">
          <div className="flex w-full h-[28px] gap-[12px]">
            <label
              htmlFor="website"
              className={`w-full whitespace-nowrap ${client?"text-[#01407e]":"text-[#AD0505]"} web-h-3 font-seoul-namsan hover:cursor-pointer`}
            >
              Website
            </label>
            <div
              className="flex w-[73px] h-[23px] gap-[12px] hover:cursor-pointer items-center"
              onClick={() => setWebsiteForm()}
            >
              <span className="w-[45px] h-[23px] font-SeoulNamsan web-b-3">
                Cancel
              </span>
              <img
                src="/icons-svg/SVG-General/Close_2.svg"
                alt="cancel"
                className="w-[16px] h-[16px]"
              />
            </div>
          </div>
          <input
            type="text"
            {...register("website", { required: true })}
            id="website"
            className=" outline-none border-b w-full"
          />
        </div>
        {/* <span
          className="w-full h-fit font-SeoulNamsan web-b-2"
        >
          We&apos;ll send you a one-time token (OTP)&apos; to the telephone
          number above to make sure everything is working properly.
        </span> */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full h-[48px] gap-1 rounded-lg pt-1 ${client?"bg-main-blue":"bg-main"} text-white font-penumbra-sans h-2b`}
        //   onClick={() => phoneOtpClick()}
        >
          <LoaderBtn isSubmitting={isSubmitting} />
          
        </button>
      </form>
    );
  }