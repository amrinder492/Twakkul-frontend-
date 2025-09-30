"use client";

import { DevelopmentState } from '@/lib/types';
import React, { useEffect } from 'react'
import { useForm } from "react-hook-form";



// interface FormValues {
//     [key: string]: string;
// };

const DevelopmentPropertyForm = ({SubmitFC, changeTab, devValues}: {SubmitFC: (data?: DevelopmentState | null) => void, changeTab: ()=>void, devValues: DevelopmentState | null}) => {

    const { register, handleSubmit, reset, formState:{errors} } = useForm({
        defaultValues: {
            name: "",
            description: "",
            totalFloors: "",
        }
    });
    
    const onSubmit = (data: DevelopmentState) => {
        console.log(data);
        SubmitFC(data)
        changeTab()
    };

    useEffect(() => {
        if(devValues){
            reset(devValues);
        }      
    }, [devValues, reset])
    

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)} className="w-full mx-auto bg-white flex-c gap-9">
                {/* Name Section */}
                <div className="min-h-[136px] h-fit w-full flex-c gap-5">
                    <label className="web-h-2">Name</label>
                    <div className="h-[88px] flex-c gap-3 web-b-2">
                        <p className=" text-[#01407E]">Registered Name of Your Development / Property</p>
                        <input
                            type="text"
                            placeholder="Type Here"
                            {...register("name" ,{required: "Name is required"})}
                            className="w-full h-12 rounded-[4px] border-1p px-6 placeholder:text-[#717375] text-00 outline-none"
                        />
                    </div>
                        {errors.name && <p className='err-msg'>{errors.name.message}</p>}
                </div>

                <div className="w-full border-05p"></div>

                {/* Description Section */}
                <div className='min-h-[348px] h-fit w-full flex-c gap-5'>
                    <label className="web-h-2">Description</label>
                    <div className="relative flex-c gap-3 web-b-2">
                        <p className="text-[#01407E]">Describe Your Development / Property</p>
                        <textarea
                            placeholder="Type Here"
                            {...register("description" ,{required: "Description is required"})}
                            className="w-full h-[260px] rounded-[4px] border-1p p-6 placeholder:text-[#717375] text-00 outline-none"
                        />
                        <p className="absolute bottom-6 right-6 text-right text-[#01407E] web-b-3">500</p>
                    </div>
                    {errors.description && <p className='err-msg'>{errors.description.message}</p>}
                </div>

                {/* Building Height Section */}
                <div className="min-h-[144px] h-fit w-fit flex-c gap-5">
                    <label className="web-h-2">
                        Building Height
                    </label>
                    <p className="text-[#01407E] web-b-2">Number of Floors the Main Building:</p>
                    <div className="flex justify-between items-center gap-4 mt-2">
                        <label className="web-b-2">Total Building Floors*</label>
                        <input
                            type="number"
                            {...register("totalFloors" ,{required: "No. of floors are required"})}
                            className="w-[92px] h-12 px-3 outline-none bg-[#F5F5F5] rounded-lg border-1p no-spinner"
                        />
                        <p className="max-w-[600px] web-b-3 text-0a mt-2">
                            * From the Ground floor to the topmost floor including any mezzanine and floors dedicated for services and/or recreational facilities for the occupants
                        </p>
                    </div>
                    {errors.totalFloors && <p className='err-msg'>{errors.totalFloors.message}</p>}
                </div>

                {/* Submit Button */}
                <button type="submit" className="w-full h-14 bg-main-blue text-[#FFE6E6] h-2b rounded-[4px]">SAVE</button>
            </form>
        </div>
    )
}

export default DevelopmentPropertyForm
