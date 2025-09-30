'use client';

import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';


interface PropertyFormData {
    category: string;
    floors: number;
    bedrooms: string;
    maid: string;
    study: string;
    type: string;
    internalArea: number;
    externalArea: number;
    totalArea: number;
    unitprice: number;
    // price: string;
    amenities: string[];
    floorPlan: {
        [key: string]: FileList | null;
    };
    threeDVeiw: {
        [key: string]: FileList | null;
    };
};

interface CategoryType {
    label: string;
    key: string;
    multiple?: boolean;
}

const AddInventoryForm = () => {
    const { register, handleSubmit, watch, setValue, control } = useForm<PropertyFormData>({
        defaultValues: {
            category: '',
            floors: 1,
            bedrooms: '',
            maid: '',
            study: '',
            type: '',
            internalArea: 0,
            externalArea: 0,
            totalArea: 0,
            unitprice: 0,
            // price: '',
            amenities: [],
            floorPlan: {},
            threeDVeiw: {},
        },
    });

    const categories: CategoryType[] = [
        { label: 'Floor Plan', key: 'floorPlan' },
        { label: '3D Plan', key: 'threeDVeiw' },

    ];

    const [previewImages, setPreviewImages] = useState<Record<string, File[]>>({});


    const onSubmit = (data: PropertyFormData) => {
        console.log(data);
    };

    const toggleAmenity = (amenity: string) => {
        const currentAmenities = watch('amenities');
        const updatedAmenities = currentAmenities.includes(amenity)
            ? currentAmenities.filter((a: string) => a !== amenity)
            : [...currentAmenities, amenity];
        setValue('amenities', updatedAmenities);
    };



    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>, key: string, multiple?: boolean) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        setPreviewImages((prev) => ({
            ...prev,
            [key]: multiple ? [...(prev[key] || []), ...Array.from(files)] : [files[0]],
        }));
    };

    // Clean up object URLs when component unmounts
    useEffect(() => {
        return () => {
            Object.values(previewImages).flat().forEach((file) => URL.revokeObjectURL(URL.createObjectURL(file)));
        };
    }, [previewImages]);

    const handleRemoveImage = (key: string, index: number) => {
        setPreviewImages((prev) => {
            const updatedFiles = prev[key]?.filter((_, i) => i !== index) || [];
            return { ...prev, [key]: updatedFiles };
        });
    };


    return (
        <form onSubmit={handleSubmit(onSubmit)} className="w-full flex-c gap-9 bg-white ">
            {/* Category */}
            <div className="flex-c gap-4">
                <div className="w-[140px]">
                    <h3 className="w-[140px] h-7 web-h-2 text-00 ">Category</h3>
                </div>
                <div className="flex-c gap-3 web-b-2">
                    <p className="text-[#01407E] ">Select the Unit Category</p>
                    {['Apartment', 'Penthouse', 'Town House', 'Villa'].map((option) => (
                        <label key={option} className="block">
                            <input type="radio" value={option} {...register('category')} className="mr-3" />
                            {option}
                        </label>
                    ))}
                </div>
            </div>

            <div className="w-full border-05p"></div>

            {/* Floors */}
            <div className="flex-c gap-4">
                <div className="w-[140px]">
                    <h3 className="w-[140px] h-7 web-h-2 text-00 ">Floors</h3>
                </div>
                <div className="flex-c gap-3 web-b-2">
                    <p className="text-[#01407E]">How Many Floors Are There in This Unit?</p>
                    {[1, 2, 3].map((option) => (
                        <label key={option} className="block">
                            <input type="radio" value={option} {...register('floors', { valueAsNumber: true })} className="mr-3" />
                            {option}
                        </label>
                    ))}
                </div>
            </div>

            <div className="w-full border-05p"></div>

            {/* Bedrooms */}
            <div className="flex-c gap-4">
                <div className="w-[140px]">
                    <h3 className="w-[140px] h-7 web-h-2 text-00 ">Bedrooms</h3>
                </div>
                <div className="flex-c gap-3 web-b-2">
                    <p className="text-[#01407E]">Select Number of Bedrooms</p>
                    {['Studio', '1 Bedroom', '2 Bedroom', '3 Bedroom', '4 Bedroom', '5 Bedroom', '6 Bedroom', '7 Bedroom', '8+ Bedroom'].map((option) => (
                        <label key={option} className="block">
                            <input type="radio" value={option} {...register('bedrooms')} className="mr-3" />
                            {option}
                        </label>
                    ))}
                </div>
            </div>

            <div className="w-full border-05p"></div>

            {/* Maid */}
            <div className="flex-c gap-4">
                <div className="w-[140px]">
                    <h3 className="w-[140px] h-7 web-h-2 text-00 ">Maid</h3>
                </div>
                <div className="flex-c gap-3 web-b-2">
                    <p className="text-[#01407E]">Does the Unit Include Maids&apos; Accommodation?</p>
                    {['Yes', 'No'].map((option) => (
                        <label key={option} className="block">
                            <input type="radio" value={option} {...register('maid')} className="mr-2" />
                            {option}
                        </label>
                    ))}
                </div>
            </div>

            <div className="w-full border-05p"></div>

            {/* Study */}
            <div className="flex-c gap-4">
                <div className="w-[140px]">
                    <h3 className="w-[140px] h-7 web-h-2 text-00 ">Study</h3>
                </div>
                <div className="flex-c gap-3 web-b-2">
                    <p className="text-[#01407E]">
                        Is their a Study in the Unit?
                    </p>
                    {['Yes', 'No'].map((option) => (
                        <label key={option} className="block">
                            <input type="radio" value={option} {...register('study')} className="mr-2" />
                            {option}
                        </label>
                    ))}
                </div>
            </div>

            <div className="w-full border-05p"></div>

            {/* Type */}
            <div className="flex-c gap-4">
                <div className="w-[140px]">
                    <h3 className="w-[140px] h-7 web-h-2 text-00 ">Type</h3>
                </div>
                <div className="flex-c gap-3 web-b-2">
                    <p className="text-[#01407E]">
                        Which Type is This Unit?
                    </p>
                    {['A', 'B', 'C', 'D', 'E', 'F'].map((option) => (
                        <label key={option} className="block">
                            <input type="radio" value={option} {...register('type')} className="mr-2 " />
                            {option}
                        </label>
                    ))}
                </div>
            </div>

            <div className="w-full border-05p"></div>

            {/* // Size  */}
            <div className="flex-c gap-4 web-b-2">
                <div className="w-[140px]">
                    <h3 className="w-[140px] h-7 web-h-2 text-00 ">Size</h3>
                </div>
                <div className="flex-c gap-3">

                    <div className="flex gap-4 items-center">
                        <p className='w-[140px] text-0a '>Internal Area</p>
                        <div className='flex gap-3 border-1p h-12 w-full max-w-[200px] rounded-lg px-4 py-[10px] '>
                            <input id="internalArea" placeholder='00' type="number" step="0.01" {...register('internalArea')} className="outline-none text-right w-[126px] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
                            <span className="w-fit">SQF</span>
                        </div>
                    </div>

                    <div className="flex gap-4 items-center">
                        <p className='w-[140px] text-0a '>External Area</p>
                        <div className='flex gap-3 border-1p h-12 w-full max-w-[200px] rounded-lg px-4 py-[10px] '>
                            <input id="externalArea" placeholder='00' type="number" step="0.01" {...register('externalArea')} className="outline-none text-right w-[126px] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
                            <span className="w-fit">SQF</span>
                        </div>
                    </div>

                    <div className="flex gap-4 items-center">
                        <p className='w-[140px] text-0a '>Total Area</p>
                        <div className='flex gap-3 border-1p h-12 w-full max-w-[200px] rounded-lg px-4 py-[10px] '>
                            <input id="totalArea" placeholder='00' type="number" step="0.01" {...register('totalArea')} className="outline-none text-right w-[126px] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none placeholder:text-slate-500" />
                            <span className="w-fit">SQF</span>
                        </div>
                    </div>

                </div>
            </div>

            <div className="w-full border-05p"></div>

            {/* // Price  */}
            <div className="flex-c gap-4 web-b-2">
                <div className="w-[140px]">
                    <h3 className="w-[140px] h-7 web-h-2 text-00 ">Price</h3>
                </div>
                <div className="flex-c gap-3">

                    <div className="flex gap-4 items-center">
                        <p className='w-[140px] text-0a '>Unit Price</p>
                        <div className='flex gap-3 border-1p h-12 w-full max-w-[200px] rounded-lg px-4 py-[10px] '>
                            <input id="unitprice" placeholder='00' type="number" step="0.01" {...register('unitprice')} className="outline-none text-right w-[126px] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
                            <span className="w-fit">SQF</span>
                        </div>
                    </div>

                </div>
            </div>

            <div className="w-full border-05p"></div>

            {/* Amenities */}
            <div className="flex gap-4">
                <div className="w-[140px]">
                    <h3 className="w-[140px] h-7 web-h-3 text-00 ">Unit Amenities</h3>
                </div>
                <div className="flex flex-wrap gap-3 ">
                    {['Balcony / Patio', 'Sea View', 'Central AC', 'City View', 'Appliances', 'Wardrobes', 'Private Pool', 'Smart Home', 'Smart Access', 'Private Garden'].map((amenity) => (
                        <button
                            key={amenity}
                            type="button"
                            className={`lg:w-[200px] h-[104px] rounded-[4px] text-center transition-all flex-c justify-center items-center gap-2 bg-f4 font-[400] ${watch('amenities').includes(amenity) ? 'border-1p !border-[#0259B0]' : ''}`}
                            onClick={() => toggleAmenity(amenity)}
                        >
                            <img src="/icons/security.svg" alt="icon" />
                            {amenity}
                        </button>



                    ))}
                </div>
            </div>

            {/* // images */}
            {categories.map(({ label, key, multiple }, index) => (<>
                <div key={key} className="flex  gap-4">
                    <label className="max-w-[172px] w-full mr-2">{label}</label>
                    <Controller
                        name={key as keyof PropertyFormData}
                        control={control}
                        render={({ field: { onChange } }) => (
                            <>
                                <input
                                    type="file"
                                    multiple={multiple}
                                    accept="image/*"
                                    onChange={(e) => {
                                        onChange(e.target.files);
                                        handleImageChange(e, key, multiple);
                                    }}
                                    className="hidden"
                                    id={key}
                                />
                                <label
                                    htmlFor={key}
                                    className="flex items-center justify-center w-24 h-24 border-1p !border-[#E6E6E6] bg-[#F4F3EF] text-gray-500 cursor-pointer rounded-md"
                                >
                                    <img src="/icons/pluse.svg" alt="icon" />
                                </label>

                            </>
                        )}
                    />
                    <div className="flex gap-2 mt-2 h-full">
                        {previewImages[key]?.map((file, index) => (
                            <div key={index} className="relative group">
                                <img
                                    src={URL.createObjectURL(file)}
                                    alt="Preview"
                                    className="w-[324px] max-h-full object-cover rounded-md"
                                />
                                <button
                                    type="button"
                                    className="absolute top-4 right-4 w-6 h-6  bg-[#FFFFFF80] rounded-full text-[16px]"
                                    onClick={() => handleRemoveImage(key, index)}
                                >
                                    <span className='m-auto h-fit w-fit  text-black'>✕</span>
                                </button>
                            </div>
                        ))}
                    </div>

                </div>

                {index == 0  &&  <div className="w-full border-05p"></div>}
            </>
            ))}

            {/* Save Button */}
            <button className='bg-main-blue w-full h-14 shadow-[0px_4px_8px_0px_#0000001F] rounded-[4px] text-[#FFE6E6] font-PenumbraSansStd text-[18px] leading-[21px] tracking-[5%]'>
                SAVE
            </button>
        </form>
    );
};

export default AddInventoryForm;
