"use client";

import { useForm } from "react-hook-form";
import { useState, useEffect, useRef } from "react";
import { GalleryState } from "@/lib/types";

interface CategoryType {
  label: string;
  key: string;
  multiple?: boolean;
}

const categories: CategoryType[] = [
  { label: "Main Image 1 (Property Listing)", key: "mainImage1" },
  { label: "Main Image 2 (Property Detail)", key: "mainImage2" },
  { label: "Overview / Master Plan", key: "overview" },
  { label: "Exterior / Architecture", key: "exterior", multiple: true },
  { label: "Outdoor / Landscape", key: "outdoor", multiple: true },
  { label: "Recreation / Sports", key: "recreation", multiple: true },
  { label: "Amenities / Facilities", key: "amenities", multiple: true },
  { label: "Lobby/ Building Interior", key: "lobby", multiple: true },
  { label: "Unit Interior", key: "unitInterior", multiple: true },
];

const PropertyImageUpload = ({
  SubmitFC,
  defValues,
}: {
  SubmitFC: (data: GalleryState) => void;
  defValues: GalleryState | null;
}) => {
  const { register, handleSubmit, setValue, reset } = useForm<GalleryState>();
  const [previewImages, setPreviewImages] = useState<
    Record<string, (File | string)[]>
  >({});
  const inputRefs = useRef<Record<string, (HTMLInputElement | null)[]>>({});

  useEffect(() => {
    if (defValues) {
      reset(defValues);

      const converted: Record<string, (File | string)[]> = {};
      for (const { key } of categories) {
      const value = defValues[key as keyof typeof defValues];

      if (!value) {
        converted[key] = [];
      } else if (value instanceof FileList) {
        converted[key] = Array.from(value).filter(Boolean);
      } else if (Array.isArray(value)) {
        converted[key] = (value as (string | File)[])
          .map((v) => (typeof v === "string" || v instanceof File ? v : ""))
          .filter((v): v is string | File => Boolean(v && v !== ""));
      } else if (typeof value === "string" || value) {
        converted[key] = value && value !== "" ? [value] : [];
      } else {
        converted[key] = [];
      }
    }
      setPreviewImages(converted);
    }
  }, [defValues, reset]);

  const onSubmit = (data: GalleryState) => {
    
    const formData: GalleryState = {};
    for (const key in previewImages) {
      const images = previewImages[key];
      if (images.length === 1) {
        // @ts-expect-error: key is a dynamic string not inferred as keyof GalleryState
        formData[key] = images[0];
      } else if (images.length > 1) {
      // @ts-expect-error: key is a dynamic string not inferred as keyof GalleryState
        formData[key] = images;
      } else {
        formData[key] = null;
      };
    }
    // if (defValues) {
    //   console.log("Submitted data:", formData);
    //   SubmitFC(formData);
    // } else {
    // }
      console.log("Submitted data:", data);
      SubmitFC(data);
  };

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    key: string
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setPreviewImages((prev) => {
      const updated = [...(prev[key] || []), file].slice(0, 2);
      const dt = new DataTransfer();
      updated.forEach((f) => {
        if (f instanceof File) dt.items.add(f);
      });
      setValue(key, dt.files);
      return { ...prev, [key]: updated };
    });

    // Reset input value to allow re-upload of same file
    if (inputRefs.current[key]) {
      const index = parseInt(e.target.dataset.index || "0", 10);
      const input = inputRefs.current[key][index];
      if (input) input.value = "";
    }
  };

  const handleRemoveImage = (key: string, index: number) => {
    setPreviewImages((prev) => {
      const updated = [...(prev[key] || [])];
      updated.splice(index, 1);
      const dt = new DataTransfer();
      updated.forEach((f) => {
        if (f instanceof File) dt.items.add(f);
      });
      setValue(key, dt.files);
      return { ...prev, [key]: updated };
    });
  };

  // 🧼 Clean up object URLs
  useEffect(() => {
    const urlsToRevoke: string[] = [];
    Object.values(previewImages)
      .flat()
      .forEach((img) => {
        if (img instanceof File) {
          const url = URL.createObjectURL(img);
          urlsToRevoke.push(url);
        }
      });
    return () => {
      urlsToRevoke.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewImages]);

  return (
    <div className="w-full mx-auto bg-white flex-c gap-9">
      <div className="h-[76px] w-full flex-c gap-5">
        <h2 className="text-[19px] leading-[28px] tracking-[3%] text-00">
          Features and Amenities
        </h2>
        <h3 className="text-[17px] leading-[27px] tracking-[-0.25%] text-[#01407E]">
          Add Images of This Property
        </h3>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex-c gap-9 ">
          <div className="flex-c gap-9 text-[17px] leading-[28px] tracking-[1%] text-0a">
            {categories.map(({ label, key, multiple }) => {
              const currentImages = previewImages[key] || [];
              const remainingSlots = (multiple ? 2 : 1) - currentImages.length;

              return (
                <div key={key} className="flex gap-4">
                  <label className="max-w-[172px] w-full mr-2">{label}</label>
                  <div className="flex gap-4">
                    {[...Array(remainingSlots)].map((_, i) => (
                      <label
                        key={`${key}-${i}`}
                        htmlFor={`${key}-${i}`}
                        className="flex items-center justify-center w-24 h-24 border border-[#E6E6E6] bg-[#F4F3EF] text-gray-500 cursor-pointer rounded-md"
                      >
                        <img src="/icons/pluse.svg" alt="Add" />
                        <input
                          id={`${key}-${i}`}
                          type="file"
                          accept="image/*"
                          {...register(`${key}[${i}]`)}
                          onChange={(e) => handleImageChange(e, key)}
                          className="hidden"
                          data-index={i}
                          ref={(el) => {
                            if (!inputRefs.current[key])
                              inputRefs.current[key] = [];
                            inputRefs.current[key][i] = el;
                          }}
                        />
                      </label>
                    ))}
                  </div>

                  <div className="flex gap-2 mt-2 h-full">
                    {currentImages.map((img, index) => {
                      const src =
                        img instanceof File ? URL.createObjectURL(img) : img;

                      return (
                        <div key={index} className="relative group">
                          <img
                            src={src}
                            alt="Preview"
                            className="w-[324px] max-h-full object-cover rounded-md"
                          />
                          <button
                            type="button"
                            className="absolute flex justify-center items-center top-4 right-4 w-6 h-6 bg-[#FFFFFF80] rounded-full"
                            onClick={() => handleRemoveImage(key, index)}
                          >
                            <img
                              src="/icons-svg/SVG-General/Close_2.svg"
                              alt="cancel"
                              className="h-3 w-3"
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          <button
            type="submit"
            className="w-full h-14 bg-main-blue text-[#FFE6E6] text-center rounded-[4px] transition"
          >
            SAVE
          </button>
        </div>
      </form>
    </div>
  );
};

export default PropertyImageUpload;
