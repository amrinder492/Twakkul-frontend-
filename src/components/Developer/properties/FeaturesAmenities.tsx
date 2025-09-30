'use client';

import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { FeaturesState } from '@/lib/types';


type FormValues = {
  amenities: Record<string, string[]>;
};


const categories = [
  {
    name: 'General',
    groupName: 'general',
    items: ['24x7 Security', 'High Speed Lifts', 'Gardens', 'Covered Parking', 'Smart Access', 'Lazy River']
  },
  {
    name: 'Recreational',
    groupName: 'recreational',
    items: ['Aqua Park', 'BBQ Area', 'Beach Access', "Children's Pool", 'Games Room', "Children's Play Area", 'Movie Theatre', 'Swimming Pool', 'Outdoor Cinema', 'Relaxation Areas', 'Reading Room', 'Jacuzzi']
  },
  {
    name: 'Sports',
    groupName: 'sports',
    items: ['Cycling Track', 'Kayaking', "Ladies' Gym", "Men's Gym", 'Paddle Courts', 'Running Track', 'Sauna / Steam', 'Tennis Courts', 'Squash Courts', 'Yoga Studio']
  },
  {
    name: 'Shopping / Food',
    groupName: 'ShoppingAndFood',
    items: ['Dining Outlets', 'Street Market', 'Retail Outlets', 'Supermarket']
  },
  {
    name: 'Work',
    groupName: 'work',
    items: ['Business Centre', 'Meeting Rooms', 'Podcast Studio']
  },
  {
    name: 'Other',
    groupName: 'other',
    items: ['Prayer Area', 'Wedding Venue', 'Recycling Centre', 'Dog Park']
  }
];

export default function FeaturesAmenities({SubmitFC, changeTab, defValues}: {SubmitFC: (data: FormValues | FeaturesState) => void, changeTab: ()=>void, defValues: Record<string, string[]> | FeaturesState | null}) {
  const {  handleSubmit, setValue, reset } = useForm<FormValues>();
  const [selectedAmenities, setSelectedAmenities] = useState<Record<string, string[]>>({});
  const [tempSelectedAmenities, setTempSelectedAmenities] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if(defValues){
      reset(defValues);
      setSelectedAmenities(defValues as Record<string, string[]>)
      setTempSelectedAmenities(defValues as Record<string, string[]>)
    }
  }, [])

  const onSubmit = (data: FormValues) => {
    console.log('Selected Amenities:', selectedAmenities);
    // const sendData = selectedAmenities
    if(selectedAmenities === tempSelectedAmenities) {
      SubmitFC({ amenities: selectedAmenities });
    }else {
      SubmitFC(data);
    }
    changeTab()
  };

  
  

  const toggleAmenity = (categoryName: string, amenity: string) => {
    setSelectedAmenities((prev) => {
      const currentCategory = prev[categoryName] || [];
      const updatedCategory = currentCategory.includes(amenity)
        ? currentCategory.filter((item) => item !== amenity)
        : [...currentCategory, amenity];

      const updatedAmenities = {
        ...prev,
        [categoryName]: updatedCategory,
      };

      setValue('amenities', updatedAmenities);
      return updatedAmenities;
    });
  };


  return (
    <div className="w-full mx-auto bg-white flex-c gap-9">
      <div className="h-[76px] w-full flex-c gap-5">
      <h2 className=" web-h-2 text-00">Features and Amenities</h2>
      <h3 className=' web-b-2 text-[#01407E]'>Select All Amenities the Property Offers</h3>
      </div>
      <form onSubmit={handleSubmit(onSubmit) }>
        <div className="flex-c gap-9">
        <div className="flex-c gap-9">
        {categories.map((category) => (
          <div key={category.name} className=" web-b-2 text-00 flex gap-9 h-full">
            <h3 className="w-[140px] web-h-3">{category.name}</h3>
            <div className="flex flex-wrap w-full gap-3 h-full max-w- [780px]">
              {category.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleAmenity(category.groupName, item)}
                  className={`lg:w-[200px] h-[104px] rounded-[4px] max-lg:px-4 text-center transition-all flex-c justify-center items-center gap-2 bg-f4 font-[400]  ${
                    selectedAmenities[category.groupName]?.includes(item) ? 'border-1p !border-[#0259B0]' : ''
                  }`}
                >
                  <img src="/icons/security.svg" alt="icon" />
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}
        </div>
        <button type="submit" className="w-full h-14 bg-main-blue text-[#FFE6E6] text-center rounded-[4px] h-2b transition">SAVE</button>
        </div>
      </form>
    </div>
  );
}
