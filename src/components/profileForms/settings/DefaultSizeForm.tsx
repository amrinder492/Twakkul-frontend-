import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  defaultSize: string;
};

export default function DefaultSizeForm({clientSide = false}: {clientSide?: boolean}){
    
  const {
    register,
    handleSubmit,
    // watch,
    // formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    defaultValues: {
      defaultSize: 'squareMeters'
    }
  });

  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);

    return(
        <form onChange={handleSubmit(onSubmit)} className="flex flex-col w-full h-[174px] gap-4 rounded border border-[#E6E6E6] bg-[#FFFFFF] p-[24px_36px_20px_36px]">
            <div className="flex flex-col w-full h-[36px] gap-[8px]">
              <div className="flex w-full h-[27px] gap-[12px]">
                <span className="w-full h-[28px] font-SeoulNamsan web-h-3">
                  Default Size
                </span>
                
              </div>
              <div className="w-full border border-[#D8DCE0]"></div>
            </div>
            <div className="flex items-center w-full h-[27px] gap-[12px]">
              {/* radio button */}
              <div className="flex gap-[2px] items-center">
                <input
                  type="radio"
                  {...register("defaultSize")}
                  value="squareMeters"
                  className={`w-[16px] h-[16px]  ${clientSide ? 'accent-[#01407E]' : 'accent-[#AD0505]'}`}
                />
              </div>
              <span className="w-full h-[27px] font-SeoulNamsan text-[17px] leading-[27px] tracking-[-0.25%]">
                Square Metres (SQM)
              </span>
            </div>
            <div className="flex items-center w-full h-[27px] gap-[12px]">
              {/* radio button */}
              <div className="flex gap-[2px] items-center">
                <input
                  type="radio"
                  {...register("defaultSize")}
                  value="squareFeet"
                  className={`w-[16px] h-[16px]  ${clientSide ? 'accent-[#01407E]' : 'accent-[#AD0505]'}`}
                />
              </div>
              <span className="w-full h-[27px] font-SeoulNamsan text-[17px] leading-[27px] tracking-[-0.25%]">
                Square Feet (SQF)
              </span>
            </div>
          </form>
    )
}