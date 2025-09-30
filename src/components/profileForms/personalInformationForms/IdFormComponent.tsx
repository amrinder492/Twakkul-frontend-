import LoaderBtn from "@/components/form/LoaderBtn";
import { BACKEND_URL_V1 } from "@/lib/constants";
import axios from "axios";
import { useForm, SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";

type Inputs = {
  govId: string;
};

type Props = {
  setIdForm: () => void;
  client?: boolean;
};

export default function IdFormComponent({ setIdForm, client = false }: Props) {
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
        setIdForm()
        return;
      } 
      toast.error(res.data?.data?.message || 'something went wrong' );
    } catch (error) {
      console.log('error',error)
      toast.error('something went wrong')
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col w-full gap-4 rounded-lg bg-white border border-[#E6E6E6] p-6"
    >
      {/* Header with label + cancel */}
      <div className="flex justify-between items-center">
        <label
          htmlFor="govtId"
          className={`web-h-3 hover:cursor-pointer ${
            client ? "text-[#01407E]" : "text-[#AD0505]"
          }`}
        >
          Government ID
        </label>
        <button
          type="button"
          className="flex items-center gap-2 cursor-pointer"
          onClick={setIdForm}
        >
          <span className="web-b-3 text-[#0A0A0A]">Cancel</span>
          <img
            src="/icons-svg/SVG-General/Close_2.svg"
            alt="cancel"
            className="w-4 h-4"
          />
        </button>
      </div>

      {/* ID input field */}
      <input
        type="text"
        {...register("govId", { required: true })}
        id="govId"
        className="outline-none border-b w-full h-[28px]"
      />

      {/* Submit button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full h-12 rounded-lg pt-1 text-white h-2b text-center ${
          client ? "bg-main-blue" : "bg-main"
        }`}
      >
        <LoaderBtn isSubmitting={isSubmitting} text="SUBMIT" />
        
      </button>
    </form>
  );
}
