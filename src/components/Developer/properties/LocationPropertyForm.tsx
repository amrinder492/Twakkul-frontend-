"use client";

import React, { useEffect, useState } from 'react'
import { useForm } from "react-hook-form";
import MapPicker from './MapPicker';
import { LocationState } from '@/lib/types';
import { toast } from 'react-toastify';


// interface FormValues {
//     [key: string]: string | number;
// };

type LocationProps = {
  emirate: string;
  community: string;
  plotNumber: string;
  makaniNumber: string;
  buildingName: string;
  streetName: string;
};

interface LatLngProps {
    lat: number;
    lng: number;
}
const LocationPropertyForm = ({SubmitFC, changeTab, values, LatLng}: {SubmitFC: (data: LocationState) => void, changeTab: ()=>void, values: LocationProps | null, LatLng?: LatLngProps}) => {

    const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

    const { register, handleSubmit, reset } = useForm({
        defaultValues: {
            emirate: "",
            community: "",
            plotNumber: "",
            makaniNumber: "",
            buildingName: "",
            streetName: "",
        }
    });

    const onSubmit = (data: LocationState) => {
        console.log(data,location,"location");
        if(!values){
        if(location?.lat === undefined) {
            return toast.error('Location is required')
        }
        }
        const allData = { ...data, ...location}
        console.log('data------',allData);
        SubmitFC(allData)
        changeTab()
    };

    useEffect(() => {
      if(values){
        reset(values);
      }
    }, [values, reset])
    

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)} className="w-full mx-auto bg-white flex-c gap-9">
                {/* Emirate Selection */}
                <div className='flex flex-col gap-5'>
                    <label className="web-h-2 text-00">Emirate</label>
                    <div className="flex-c gap-3 web-b-2 text-00">
                        <p className="text-[#01407E]">In Which Emirate Is This Development?</p>
                        {[
                            "Abu Dhabi",
                            "Dubai",
                            "Sharjah",
                            "Ajman",
                            "Ras Al Khaimah",
                            "Umm Al Quwain",
                            "Fujairah",
                        ].map((emirate, i) => (
                            <label key={i} className="flex items-center gap-2 text-[#313131]">
                                <input type="radio" value={emirate} {...register("emirate")} className="accent-[#01407E]" />
                                {emirate}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Community Selection */}
                <div className="flex-c gap-5 web-b-2 text-00">
                    <label className="web-h-2">Community</label>
                    <div className="flex-c gap-3">
                        <p className="text-[#01407E]">Which Community Is the Property Located In?</p>
                        <select {...register("community")} className="w-[520px] h-[60px] border-1p rounded-lg px-6 py-2 bg-[#F5F5F5]">
                            <option value="">Community</option>
                            <option value="community1">Community 1</option>
                            <option value="community2">Community 2</option>
                        </select>
                        {/* <button>
                                <h4>Community</h4>
                                <img src="" alt="" />
                            </button> */}
                    </div>
                </div>

                {/* Location Fields */}
                <div className="flex-c gap-5 web-b-2 text-00">

                    <label className="web-h-2 text-00">Location</label>

                    <div className="flex-c gap-3 ">
                        <div className="max-w-[520px] w-full flex justify-between items-center gap-6">
                            <label className="text-0a">Property Makani Number</label>
                            <input type="text"  {...register("plotNumber")} className="h-12 w-full max-w-[300px] border-1p bg-[#F5F5F5] rounded-lg px-3 outline-none" />
                        </div>

                        <div className="max-w-[520px] w-full flex justify-between items-center gap-6">
                            <label className="text-0a">Property Makani Number</label>
                            <input type="text"  {...register("makaniNumber")} className="h-12 w-full max-w-[300px] border-1p bg-[#F5F5F5] rounded-lg px-3 outline-none" />
                        </div>

                        <div className="max-w-[520px] w-full flex justify-between items-center gap-6">
                            <label className="text-0a">Property / Building Name</label>
                            <input type="text"  {...register("buildingName")} className="h-12 w-full max-w-[300px] border-1p bg-[#F5F5F5] rounded-lg px-3 outline-none" />
                        </div>

                        <div className="max-w-[520px] w-full flex justify-between items-center gap-6">
                            <label className="text-0a">Road / Street Name</label>
                            <input type="text"  {...register("streetName")} className="h-12 w-full max-w-[300px] border-1p bg-[#F5F5F5] rounded-lg px-3 outline-none" />
                        </div>

                    </div>
                    
                    {/* // end location  */}
                    <div className="w-full">
                        <MapPicker 
                        onSelect={(lat: number, lng: number) => void setLocation({ lat, lng })}
                        listLocation={values ? LatLng : null}
                        />

                        {location && (
                            <p>
                                Selected Coordinates: {location.lat}, {location.lng}
                            </p>
                        )}
                    </div>
                </div>


                {/* Submit Button */}
                <button type="submit" className="w-full h-14 h-2b  bg-main-blue text-[#FFE6E6] ">SAVE</button>
            </form>
        </div>
    )
}

export default LocationPropertyForm
