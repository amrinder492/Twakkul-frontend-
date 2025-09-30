import { BACKEND_URL_V1 } from "@/lib/constants";
import axios from "axios";
import { LoaderIcon } from "lucide-react";
import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";

type Inputs = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export default function PasswordForm({getPasswordForm, clientSide=false}: {getPasswordForm: () => void, clientSide?:boolean}) {
  const {
    register,
    handleSubmit,
    // watch,
    formState: {
      //  errors,
        isSubmitting },
  } = useForm<Inputs>();
  const [loading, setLoading] = useState(false);

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setLoading(true);
    console.log(data);
    if(data.confirmPassword !== data.newPassword) {
      setLoading(false);
      return toast.error('Password does not match, please enter password again')
    };
    try {
      const res = await axios.post( `${BACKEND_URL_V1}/users/update-password`,data
      );
      if (res.status === 201) {
        toast.success("successfully account created");
        setLoading(false);
        return;
      } 
      toast.error(res.data.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log('error',error)
      toast.error('something went wrong')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full h-[360px] gap-4 rounded-lg border border-[#E6E6E6] bg-white pt-6 pr-9 pb-6 pl-9">
      {/* current password */}
      <div className="flex flex-col w-full h-[72px] gap-[22px]">
        <div className="flex w-auto h-auto">
          <label
            htmlFor="currentpassword"
            className={`w-full whitespace-nowrap ${clientSide?"text-[#01407E]":"text-[#AD0505]"}  font-seoul-namsan font-normal text-[17px] leading-[28px] tracking-[0.01em] align-bottom hover:cursor-pointer`}
          >
            Current Password
          </label>
          <div
            className="flex w-[73px] h-[23px] gap-[12px] hover:cursor-pointer"
            onClick={() => getPasswordForm()}
          >
            <span className="w-[45px] h-[23px] font-SeoulNamsan web-b-3">
              Cancel
            </span>
            <img
              src="/icons/cancel.svg"
              alt="cancel"
              className="w-[16px] h-[16px]"
            />
          </div>
        </div>
        <input
          type="text"
          {...register("currentPassword")}
          id="currentpassword"
          className=" outline-none border-b w-full h-[28px] gap-[12px]"
        />
      </div>

      {/* new password */}
      <div className="flex flex-col w-full h-[72px] gap-[22px]">
        <div className="flex w-auto h-auto">
          <label
            htmlFor="newpassword"
            className={`w-full whitespace-nowrap ${clientSide?"text-[#01407E]":"text-[#AD0505]"}  font-seoul-namsan font-normal text-[17px] leading-[28px] tracking-[0.01em] align-bottom hover:cursor-pointer`}
          >
            New Password
          </label>
        </div>
        <input
          type="text"
          {...register("newPassword")}
          id="newpassword"
          className=" outline-none border-b w-full h-[28px] gap-[12px]"
        />
      </div>

      {/* confirm password */}
      <div className="flex flex-col w-full h-[72px] gap-[22px]">
        <div className="flex w-auto h-auto">
          <label
            htmlFor="confirmpassword"
            className={`w-full whitespace-nowrap ${clientSide?"text-[#01407E]":"text-[#AD0505]"}  font-seoul-namsan font-normal text-[17px] leading-[28px] tracking-[0.01em] align-bottom hover:cursor-pointer`}
          >
            Confirm Password
          </label>
        </div>
        <input
          type="text"
          {...register("confirmPassword")}
          id="confirmpassword"
          className=" outline-none border-b w-full h-[28px] gap-[12px]"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full h-[48px] gap-1 rounded-lg pt-1 ${clientSide?"bg-main-blue":"bg-g2"}  text-white font-penumbra-sans font-normal text-[18px] leading-[21px] tracking-[0.05em] text-center align-bottom`}
      >
        {loading ? (
                        <LoaderIcon className="animate-[rotate_3s_linear_infinite] mx-auto" />
                      ) : (
                        "UPDATE"
                      )}
        
      </button>
    </form>
  );
}
