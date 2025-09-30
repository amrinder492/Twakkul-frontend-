import { BACKEND_URL_V1 } from "@/lib/constants";
import axios from "axios";
import { LoaderIcon } from "lucide-react";
import {useForm, SubmitHandler} from "react-hook-form"
import { toast } from "react-toastify";

type Inputs = {
  houseNo: number;
  floor:number;
  buildingName:string;
  street:string;
  district:string;
  community:string;
  postCode:number;
  country:string
 }

export default function AddressFormComponent({setAddressForm, client=false}:{setAddressForm:()=>void, client?:boolean}) {
  const {
      register,
      handleSubmit,
      // watch,
      formState: { isSubmitting },
    } = useForm<Inputs>()
  
    const onSubmit: SubmitHandler<Inputs> = async (data) => {
      const address = {...data}
      console.log(address);
      try {
      const res = await axios.post( `${BACKEND_URL_V1}/users/update-user-detail`, {address} );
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
    }
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full h-full gap-6 rounded-lg border border-[#E6E6E6] bg-white pt-6 pr-9 pb-6 pl-9">
        <div className="flex w-full h-[28px] gap-[12px]">
          <span className={`w-full whitespace-nowrap ${client?"text-[#01407E]":"text-[#AD0505]"} font-seoul-namsan web-h-3 hover:cursor-pointer`}>
            Address
          </span>
          <div
            className="flex w-[73px] h-[23px] gap-[12px] hover:cursor-pointer items-center"
            onClick={() => setAddressForm()}
          >
            <span className="w-[45px] h-[23px] web-b-3 font-seoul-namsan">
              Cancel
            </span>
            <img
              src="/icons-svg/SVG-General/Close_2.svg"
              alt="cancel"
              className="w-[16px] h-[16px]"
            />
          </div>
        </div>

        <div className="flex flex-col w-full h-[334px] gap-[24px]">
          {/* first field */}
          <div className="flex w-full h-[68px] gap-[32px]">
            <div className="flex flex-col w-full h-[68px] gap-[22px]">
              <label
                htmlFor="houseno"
                className="w-full h-[24px] font-seoul-namsan web-h-5 text-[#717375] "
              >
                House/Apt No.
              </label>
              <input
                type="text"
                {...register("houseNo")}
                id="houseno"
                className=" outline-none border-b w-full"
              />
            </div>

            <div className="flex flex-col w-full h-[68px] gap-[22px]">
              <label
                htmlFor="floor"
                className="w-full h-[24px] font-seoul-namsan web-h-5 text-[#717375] "
              >
                Floor
              </label>
              <input
                type="text"
                {...register("floor")}
                id="floor"
                className=" outline-none border-b w-full"
              />
            </div>
          </div>

          {/* second field */}
          <div className="flex w-full h-[68px] gap-[32px]">
            <div className="flex flex-col w-full h-[68px] gap-[22px]">
              <label
                htmlFor="buildingName"
                className="w-full h-[24px] font-seoul-namsan web-h-5 text-[#717375] "
              >
                Building Name
              </label>
              <input
                type="text"
                {...register("buildingName")}
                id="buildingName"
                className=" outline-none border-b w-full"
              />
            </div>

            <div className="flex flex-col w-full h-[68px] gap-[22px]">
              <label
                htmlFor="street/road"
                className="w-full h-[24px] font-seoul-namsan web-h-5 text-[#717375] "
              >
                Street / Road
              </label>
              <input
                type="text"
                {...register("street")}
                id="street/road"
                className=" outline-none border-b w-full"
              />
            </div>
          </div>

          {/* third field */}
          <div className="flex w-full h-[68px] gap-[32px]">
            <div className="flex flex-col w-full h-[68px] gap-[22px]">
              <label
                htmlFor="Community/Neighbourhood/District"
                className="w-full h-[24px] font-seoul-namsan web-h-5 text-[#717375] "
              >
                Community / Neighbourhood / District
              </label>
              <input
                type="text"
                {...register("district")}
                id="Community/Neighbourhood/District"
                className=" outline-none border-b w-full"
              />
            </div>

            <div className="flex flex-col w-full h-[68px] gap-[22px]">
              <label
                htmlFor="Community"
                className="w-full h-[24px] font-seoul-namsan web-h-5 text-[#717375] "
              >
                Community
              </label>
              <input
                type="text"
                {...register("community")}
                id="Community"
                className=" outline-none border-b w-full"
              />
            </div>
          </div>

          {/* forth field */}
          <div className="flex w-full h-[68px] gap-[32px]">
            <div className="flex flex-col w-full h-[68px] gap-[22px]">
              <label
                htmlFor="PostCode"
                className="w-full h-[24px] font-seoul-namsan web-h-5 text-[#717375] "
              >
                Post Code / P O Box
              </label>
              <input
                type="text"
                {...register("postCode")}
                id="PostCode"
                className=" outline-none border-b w-full"
              />
            </div>

            <div className="flex flex-col w-full h-[68px] gap-[22px]">
              <label
                htmlFor="Country"
                className="w-full h-[24px] font-seoul-namsan web-h-5 text-[#717375] "
              >
                Country
              </label>
              <input
                type="text"
                {...register("country")}
                id="Country"
                className=" outline-none border-b w-full"
              />
            </div>
          </div>
        </div>
        {/* button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full h-[48px] gap-1 rounded-lg pt-1 mt-3 ${client?"bg-main-blue":"bg-main"} text-white h-2b`}
        >
          {isSubmitting ? (
                  <LoaderIcon className="animate-[spin_1.5s_linear_infinite] mx-auto" />
                ) : (
                  "UPDATE"
                )}
        </button>
      </form>
    );
  }