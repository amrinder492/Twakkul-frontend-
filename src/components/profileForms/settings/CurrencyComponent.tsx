import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  currency: string;
};

interface Currencies {
  label: string;
  code: string;
}

const currencies: Currencies[] = [
  { label: "Arab Emirate Dirhams", code: "AED" },
  { label: "US Dollars", code: "USD" },
  { label: "Saudi Riyals", code: "SAR" },
  { label: "Pound Sterling", code: "GBP" },
  { label: "Euro", code: "EUR" },
  { label: "Indian Rupees", code: "INR" },
  { label: "Chinese Renminbi", code: "CNY" },
  { label: "Russian Rouble", code: "RUB" },
  { label: "Pakistan Rupees", code: "PKR" },
];

export default function CurrencyComponent({
  getCurrencyComponent,
  clientSide = false,
  onClose,
}: {
  getCurrencyComponent: () => void;
  clientSide?: boolean;
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    // watch,
    // formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    defaultValues: {
      currency: currencies[0].label,
    },
  });

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    console.log(data);
    console.log(getCurrencyComponent);
    onClose();
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="absolute flex flex-col w-[440px] h-auto bg-white rounded-[4px] p-9 gap-8 shadow-[0px_0px_18px_0px_#00000014]"
      onClick={(e) => e.stopPropagation()}
    >
      <div className=" flex flex-col w-[368px] h-[435px] gap-[24px]">
        {currencies.map((value) => {
          return (
            <div
              key={value.code}
              className="flex items-center w-[368px] h-[27px] gap-[12px]"
            >
              {/* radio button  */}
              <div className="flex gap-[2px] items-center">
                <input
                  type="radio"
                  {...register("currency")}
                  value={value.label}
                  className={`w-[16px] h-[16px]  ${
                    clientSide ? "accent-[#01407E]" : "accent-[#AD0505]"
                  }`}
                />
              </div>
              <span className="w-[287px] h-[27px] font-SeoulNamsan web-b-2">
                {value.label}
              </span>

              <span className="w-[40px] h-[27px] font-SeoulNamsan web-b-2 text-[#313131]">
                {value.code}
              </span>
            </div>
          );
        })}
      </div>
      <button
        type="submit"
        className={`w-[368px] h-[52px] rounded-[4px] font-penumbra-sans h-2b text-[#FFE6E6]   ${
          clientSide ? "bg-main-blue" : "bg-main"
        }`}
      >
        UPDATE
      </button>
    </form>
  );
}
