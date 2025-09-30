import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  otpIndex1: number;
  otpIndex2: number;
  otpIndex3: number;
  otpIndex4: number;
  otpIndex5: number;
  otpIndex6: number;
};

export default function PhoneOtpComponent({phoneOtpClick, client=false}:{phoneOtpClick:()=>void, client?:boolean}) {
  const {
      register,
      handleSubmit,
      // watch,
      // formState: { errors, isSubmitting },
    } = useForm<Inputs>();
  
    const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);

    return (
      <div className="absolute w-[556px] h-[435px] rounded-[8px] p-[4px] border border-[#D8DCE0] bg-white shadow-[0px_0px_18px_0px_#00000014]" onClick={(e)=>e.stopPropagation()}>
        <div className="w-[548px] h-[427px] px-[12px] pt-[12px]">
          <div className="flex justify-end w-[524px] h-[12px]">
            <img
              src="/icons/cancel.svg"
              alt="cancel"
              className="w-[12px] h-[12px] hover:cursor-pointer"
              onClick={() => phoneOtpClick()}
            />
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center w-[524px] h-[403px] gap-[32px] px-[12px] pb-[24px]">
            <div className="flex flex-col w-[500px] h-[28px] gap-[8px]">
              <span className={`font-PenumbraSansStd h-2b ${client?"text-[#01407e]":"text-[#AD0505]"}`}>
                PHONE NUMBER OTP
              </span>
              <div className="w-[500px] border border-[#D8DCE0]"></div>
            </div>
            <div className="flex w-[420px] h-[96px] gap-[12px]">
              <input
                type="text"
                {...register("otpIndex1")}
                maxLength={1}
                id=""
                className="w-[60px] h-[96px] bg-[#F4F3EF] text-[60px] text-center font-PenumbraSansStd outline-none"
              />
              <input
                type="text"
                {...register("otpIndex2")}
                maxLength={1}
                id=""
                className="w-[60px] h-[96px] bg-[#F4F3EF] text-[60px] text-center font-PenumbraSansStd outline-none"
              />
              <input
                type="text"
                {...register("otpIndex3")}
                maxLength={1}
                id=""
                className="w-[60px] h-[96px] bg-[#F4F3EF] text-[60px] text-center font-PenumbraSansStd outline-none"
              />
              <input
                type="text"
                {...register("otpIndex4")}
                maxLength={1}
                id=""
                className="w-[60px] h-[96px] bg-[#F4F3EF] text-[60px] text-center font-PenumbraSansStd outline-none"
              />
              <input
                type="text"
                {...register("otpIndex5")}
                maxLength={1}
                id=""
                className="w-[60px] h-[96px] bg-[#F4F3EF] text-[60px] text-center font-PenumbraSansStd outline-none"
              />
              <input
                type="text"
                {...register("otpIndex6")}
                maxLength={1}
                id=""
                className="w-[60px] h-[96px] bg-[#F4F3EF] text-[60px] text-center font-PenumbraSansStd outline-none"
              />
            </div>

            <div className="flex w-[500px] h-[54px] gap-[8px]">
              <span className="font-SeoulNamsan font-normal text-[17px] leading-[27px] tracking-[-0.25px] text-center align-bottom text-[#313131]">
                If you haven&apos;t received a message on your phone in 5
                minutes, resend or try a different phone number
              </span>
            </div>
            <div className="flex justify-between w-[500px] h-[25px] px-[24px]">
              <div className="flex justify-center items-center font-PenumbraSansStd w-auto h-[25px] gap-[6px]">
                {client?<img
                  src="/icons/leftArrowBlue.svg"
                  alt="leftArrow"
                  className="w-[6px] h-[12px]]"
                />:<img
                  src="/icons/leftArrowRed.svg"
                  alt="leftArrow"
                  className="w-[6px] h-[12px]]"
                />}
                
                <span className={`${client?"text-[#01407e]":"text-[#AD0505]"} web-l-1 hover:cursor-pointer`} onClick={() => phoneOtpClick()}>
                  CHANGE PHONE NUMBER
                </span>
              </div>

              <div className="flex justify-center items-center font-PenumbraSansStd w-auto h-[25px] gap-[6px]">
                <span className={`${client?"text-[#01407e]":"text-[#AD0505]"} web-l-1 hover:cursor-pointer`}>Resend</span>
                {client?
                <img
                src="/icons/rightArrowBlue.svg"
                alt="leftArrow"
                className="w-[6px] h-[12px]"
              />
                :
                <img
                  src="/icons/rightArrow.svg"
                  alt="leftArrow"
                  className="w-[6px] h-[12px]"
                />}
                
              </div>
            </div>
            <button className={`w-[500px] h-[48px] rounded-[8px] shadow-[0px_4px_8px_0px_#0000001F] ${client?"bg-main-blue":"bg-main"} link-3 font-PenumbraSansStd text-white`}>
              SUBMIT
            </button>
          </form>
        </div>
      </div>
    );
  }