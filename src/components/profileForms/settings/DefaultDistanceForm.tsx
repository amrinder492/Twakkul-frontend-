import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  defaultDistance: string;
};

export default function DefaultDistanceForm({clientSide = false}: {clientSide?: boolean}) {
  const {
    register,
    handleSubmit,
    // watch,
    // formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    defaultValues: {
      defaultDistance: 'metric(km,m,cm)'
    }
  });

  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);

  return (
    <form
    onChange={handleSubmit(onSubmit)}
      className="flex flex-col w-full h-[174px] gap-4 rounded border border-[#E6E6E6] bg-[#FFFFFF] p-[24px_36px_20px_36px]"
    >
      <div className="flex flex-col w-full h-[36px] gap-[8px]">
        <div className="flex w-full h-[27px] gap-[12px]">
          <span className="w-full h-[28px] font-SeoulNamsan web-h-3">
            Default Distance
          </span>
        </div>
        <div className="w-full border border-[#D8DCE0]"></div>
      </div>
      <div className="flex items-center w-full h-[27px] gap-[12px]">
        {/* radio button */}
        <div className="flex gap-[2px] items-center">
          <input
            type="radio"
            {...register("defaultDistance")}
            value="metric(km,m,cm)"
            className={`w-[16px] h-[16px]   ${clientSide ? 'accent-[#01407E]' : 'accent-[#AD0505]'}`}
          />
        </div>
        <span className="w-full h-[27px] font-SeoulNamsan web-b-2">
          Metric (Kilometres, Km), (Metres, m), (Centimetres, cm)
        </span>
      </div>
      <div className="flex items-center w-full h-[27px] gap-[12px]">
        {/* radio button */}
        <div className="flex gap-[2px] items-center">
          <input
            type="radio"
            {...register("defaultDistance")}
            value="imperial(ft,inch)"
            className={`w-[16px] h-[16px]   ${clientSide ? 'accent-[#01407E]' : 'accent-[#AD0505]'}`}
          />
        </div>
        <span className="w-full h-[27px] font-SeoulNamsan web-b-2">
          Imperial (Feet, ft), (Inches, inch)
        </span>
      </div>
    </form>
  );
}
