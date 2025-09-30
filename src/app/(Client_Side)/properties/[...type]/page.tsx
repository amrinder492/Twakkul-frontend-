"use client";

import { useForm } from "react-hook-form";
import { useEffect, useRef, useState } from "react";
// import Link from 'next/link'
import React from "react";
import FeaturesAmenities from "@/components/Developer/properties/FeaturesAmenities";
import PropertyImageUpload from "@/components/Developer/properties/PropertyImageUpload";
import Link from "next/link";
import LocationPropertyForm from "@/components/Developer/properties/LocationPropertyForm";
import DevelopmentPropertyForm from "@/components/Developer/properties/DevelopmentPropertyForm";
import { useParams } from "next/navigation";
import axios from "axios";
import { BACKEND_URL_V1 } from "@/lib/constants";
import { toast } from "react-toastify";
import {
  DevelopmentState,
  FeaturesState,
  GalleryState,
  LegalState,
  LocationState,
  PropertyFormData,
} from "@/lib/types";
import { LoaderIcon } from "lucide-react";

enum showForm {
  legal = "legal",
  Development = "Development",
  Location = "Location",
  Features = "Features",
  Gallery = "Gallery",
}

interface FormValues {
  [key: string]: FileList | File | null | string;
}
// interface FormLocation {
//   [key: string]: number | string;
// }
// interface FormValuesArray {
//   amenities: Record<string, string[]>;
// }


// const legalDefaultValues = {
//   propertyType: "",
//   occupancyStatus: "",
//   ownershipStatus: "",
//   currentStatus: "",
//   reratile: "",
//   buildingPermittile: "",
// };

// const developmentDefaultValues = {
//   name: "",
//   description: "",
//   totalFloors: "",
// };
// const locationDefaultValues = {
//   emirate: "",
//   community: "",
//   plotNumber: "",
//   makaniNumber: "",
//   buildingName: "",
//   streetName: "",
// };

const Page = () => {
  // const [legal, setLegal] = useState<FormValues>();
  // const [development, setDevelopment] = useState<DevelopmentState>();
  // const [location, setLocation] = useState<LocationState>();
  // const [features, setFeatures] = useState<FeaturesState>();
  // const [gallery, setGallery] = useState<GalleryState>();
  // const [dValues, setDValues] = useState<PropertyFormData>();
  const legal = useRef<FormValues | null>(null);
  const development = useRef<DevelopmentState | null>(null);
  const location = useRef<LocationState | null>(null);
  const features = useRef<FeaturesState | null>(null);
  const gallery = useRef<GalleryState | null>(null);
  const dValues = useRef<PropertyFormData | null>(null);

  const [updateForm, setUpdateForm] = useState<boolean>(false);
  const [loading, setLoading] = useState(false)

  const updatedlegalDefaultValues = {
  propertyType: dValues.current?.legal.propertyType,
  occupancyStatus: dValues.current?.legal.occupancyStatus,
  ownershipStatus: dValues.current?.legal.ownershipStatus,
  currentStatus: dValues.current?.legal.currentStatus,
  reratile: dValues.current?.legal.reraApproval?.title,
  buildingPermittile: dValues.current?.legal.buildingPermit.title,
};

  const params = useParams();

  const type = params.type || [];

  // const type = Array.isArray(params?.type) ? params.type[0] : params?.type;
  // console.log("34 .---type:",typeof type[0]);

  const [show, setShow] = useState<showForm>(
    (type[1] as showForm) || showForm.legal
  );



  useEffect(() => {
    if (!Object.values(showForm).includes(type[1] as showForm)) {
      setShow(showForm.legal);
    }
  }, [type]);

  // const [first, setfirst] = useState(second)
  const { register, handleSubmit, reset } = useForm<LegalState>();

  const [selectedFiles, setSelectedFiles] = useState<{
    [key: string]: File | null;
  }>({});

    useEffect(() => {
    if (type[0] == "update") {
      const getData = async () => {
        const res = await axios.get(`${BACKEND_URL_V1}/property/${type[2]}`);
        if (res.status === 200) {
          dValues.current = res.data.data
          setUpdateForm(true);
          console.log('res.data', res.data.data)
          console.log('dValues.current', dValues.current)
        }
      };
      getData();
    }
  }, [type]);

  useEffect(() => {
    if(dValues.current?.legal){
          console.log('updatedlegalDefaultValues----', updatedlegalDefaultValues)
          reset(updatedlegalDefaultValues)
        }
  }, [dValues.current, reset])
  

  const onSubmit = async (data: LegalState) => {
    console.log(BACKEND_URL_V1, data, selectedFiles);

    // const res = await axios.post(`${BACKEND_URL_V1}/property/create`, {data, selectedFiles})
    // console.log('res.data----',res.data)
    const reraApproval = selectedFiles.reraApproval;
    const buildingPermit = selectedFiles.buildingPermit;

    if (data && buildingPermit && reraApproval && show === showForm.legal) {
      legal.current = { ...data, buildingPermit, reraApproval };
      setShow(showForm.Development);
      // toast.success('okk')
      return;
    }
    if (updateForm){
    legal.current = { ...data, buildingPermit, reraApproval };
    setShow(showForm.Development);
    }else {
    return toast.error('All fields are required, Please check')
    }
  };

  async function handlerSubmitData() {
    setLoading(true)
    console.log("allllllllllllllllllllllllllllllll------------1");
    
    if(!legal.current || !development.current || !features.current || !location.current) {
      console.log("allllllllllllllllllllllllllllllll------------2");
      setLoading(false)
      return toast.error('All fields are required, Please check')
    }
    const formData = new FormData();
    
    console.log("allllllllllllllllllllllllllllllll------------3");
    // Append JSON data (stringified)
    formData.append("legal", JSON.stringify(legal.current));
    formData.append("development", JSON.stringify(development.current));
    formData.append("features", JSON.stringify(features.current));
    formData.append("location", JSON.stringify(location.current));
    if(updateForm) formData.append("gallery", JSON.stringify(gallery.current));
    
    console.log("allllllllllllllllllllllllllllllll------------4");
    console.log('formData---', formData)
    
    // files
    formData.append("reraApproval", (legal && legal.current?.reraApproval instanceof File) ? legal.current?.reraApproval : "");
    formData.append("buildingPermit", (legal && legal.current?.buildingPermit instanceof File) ? legal.current?.buildingPermit : '')
    
    console.log("allllllllllllllllllllllllllllllll------------5");
    // Check if gallery object exists
    if(!updateForm) {
      if (!gallery.current || gallery.current === null) {
        setLoading(false)
        return toast.error('Gallery data needed')}
      }

    // Append files only if they exist
    if (gallery.current?.mainImage1?.[0]) formData.append("mainImage1", gallery.current?.mainImage1[0]);
    if (gallery.current?.mainImage2?.[0]) formData.append("mainImage2", gallery.current?.mainImage2[0]);
    if (gallery.current?.overview?.[0]) formData.append("overview", gallery.current?.overview[0]);
    if (gallery.current?.amenities?.[0]) formData.append("amenities", gallery.current?.amenities[0]);
    if (gallery.current?.amenities?.[1]) formData.append("amenities2", gallery.current?.amenities[1]);
    if (gallery.current?.exterior?.[0]) formData.append("exterior", gallery.current?.exterior[0]);
    if (gallery.current?.exterior?.[1]) formData.append("exterior2", gallery.current?.exterior[1]);
    if (gallery.current?.lobby?.[0]) formData.append("lobby", gallery.current?.lobby[0]);
    if (gallery.current?.lobby?.[1]) formData.append("lobby2", gallery.current?.lobby[1]);
    if (gallery.current?.outdoor?.[0]) formData.append("outdoor", gallery.current?.outdoor[0]);
    if (gallery.current?.outdoor?.[1]) formData.append("outdoor2", gallery.current?.outdoor[1]);
    if (gallery.current?.recreation?.[0]) formData.append("recreation", gallery.current?.recreation[0]);
    if (gallery.current?.recreation?.[1]) formData.append("recreation2", gallery.current?.recreation[1]);
    if (gallery.current?.unitInterior?.[0]) formData.append("unitInterior", gallery.current?.unitInterior[0]);
    if (gallery.current?.unitInterior?.[1]) formData.append("unitInterior2", gallery.current?.unitInterior[1]);

    try {
      for (const [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }

      console.log("form-data-----------------", formData);
      // debugger
      const url = updateForm ? `${BACKEND_URL_V1}/property/update/682736cb6c125a85066bf1b4` : `${BACKEND_URL_V1}/property/create`
      console.log('url ---------', url)
      const res = await axios.post(
        `${url}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("res.data----", res.data);
      if(res.status === 200) {
        toast.success("Data submitted successfully!");
        setLoading(false);
        return;
      }
      toast.error(res.data.message)
    } catch (error) {
      console.log('error', error)
      setLoading(false)
      return toast.error("Something went wrong");
    }

    // toast.success("btn clicked");
  }

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    name: string
  ) => {
    if (e.target.files) {
      setSelectedFiles((prev) => ({
        ...prev,
        [name]: e.target.files?.[0] || null,
      }));
    }
  };

  const linkData = [
    { href: "", open: showForm.legal, title: "legal" },
    { href: "", open: showForm.Development, title: "Development / Property" },
    { href: "", open: showForm.Location, title: "Location" },
    { href: "", open: showForm.Features, title: "Features and Amenities" },
    { href: "", open: showForm.Gallery, title: "Gallery" },
  ];

  // console.log('223 line----',{...dValues?.amenities})
  return (
    <div className="relative flex flex-col w-full h-full bg-[#F4F3EF]">
      {/* //  heading  */}
      <div className="fixed z-50 bg-[#F4F3EF] w-full h-16 xl:h-20 flex justify-between items-center px-9 text-00">
        <h3 className="web-h-0">Add / Modify Development / Property</h3>
        <div className="web-h-3 flex justify-between items-center gap-3">
          <h4>Add Inventory</h4>
          <Link
            href={"/properties/inventory"}
            className="h-11 w-11 rounded-full bg-[#FFFFFF] border-1p-e6 flex items-center justify-center"
          >
            <img
              src="/icons/pluse.svg"
              alt="pluse"
              className="mx-auto m-[10px]"
            />
          </Link>
        </div>
      </div>

      {/* //  Main Container */}
      <div className="w-full h-full px-8 flex gap-6 pb-9 pt-20">
        {/* //  sidebar container  */}
        <div className="hidden lg:block">
          <div className=" flex-c gap-6">
            <div className=" bg-white h-fit w-[300px] lg:w-[324px] flex-c justify-between  gap-4 rounded-[4px] border-1p px-8 py-6">
              {linkData.map((e, i) => {
                return (
                  <>
                    <button
                      key={i}
                      onClick={() => {
                        setShow(e.open);
                      }}
                      className="h-7 w-full flex justify-between items-center "
                    >
                      <h4
                        className={`text-0a  ${
                          show == e.open
                            ? "!text-[#01407E] web-h-2"
                            : "web-h-3 "
                        }`}
                      >
                        {e.title}
                      </h4>
                      <img
                        src={
                          show == e.open
                            ? "/icons/arrowBlue.svg"
                            : "/icons/rightArrowGrey.svg"
                        }
                        alt="rightArrow"
                        className={`h-7 w-[12px]  ${
                          show == e.open ? "-rotate-90" : " h-3 w-[7px]"
                        }`}
                      />
                    </button>

                    {i < linkData.length - 1 && (
                      <div key={i*99} className="w-full border-05p"></div>
                    )}
                  </>
                );
              })}
            </div>

            {/* //   btn */}
            <button
              onClick={() => handlerSubmitData()}
              disabled={loading}
              className="bg-main-blue w-full h-14 shadow-[0px_4px_8px_0px_#0000001F] rounded-[4px] text-[#FFE6E6] font-PenumbraSansStd h-2b "
            >
              {loading ? <LoaderIcon className="animate-[spin_2s_linear_infinite] mx-auto"/>
              : 'SUBMIT'}
            </button>
          </div>
        </div>

        {/* //  right container  */}

        <div
          className={`w-full h-fit  no-scrollbar overflow-auto rounded-[4px] border-1p bg-white py-9 px-12  flex-c gap-9 max-h-[calc(100vh-212px)] xl:max-h-[calc(100vh-224px)]`}
          // style={{ maxHeight: "calc(100vh - 188px)" }}
          // style={{ maxHeight: "calc(100vh - 224px)" }}
        >
          {/* //  from  */}

          {/* // legal  */}
          {show === showForm.legal && (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="w-full mx-auto bg-white flex-c gap-9"
            >
              <div className="w-full h-full flex-c gap-5">
                <h3 className="web-h-2 text-00">Type</h3>
                <div className="flex-c gap-3 web-b-2">
                  <label className="text-[#01407E]  ">
                    Select Development / Property Type
                  </label>
                  {[
                    "Apartment Building",
                    "Residential Community",
                    "Villa Community",
                    "Single Villa",
                    "Single Apartment",
                  ].map((type, index) => (
                    <label key={index} className="flex gap-3 items-center ">
                      <input
                        type="radio"
                        value={type}
                        {...register("propertyType")}
                        className="accent-[#01407E]"
                      />
                      <span className="text-[#313131] ">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="w-full border-05p"></div>

              <div className="w-full flex-c gap-5 ">
                <h3 className="web-h-2 text-00">Status</h3>

                <div className="flex-c gap-3 web-b-2">
                  <label className="text-[#01407E]  ">
                    Is It Freehold or Leasehold?
                  </label>
                  {["Freehold", "Leasehold"].map((status, index) => (
                    <label key={index} className="flex gap-3 items-center ">
                      <input
                        type="radio"
                        value={status}
                        {...register("ownershipStatus")}
                        className="accent-[#01407E]"
                      />
                      <span className="text-[#313131] ">{status}</span>
                    </label>
                  ))}
                </div>

                <div className="flex-c gap-3 web-b-2">
                  <label className="text-[#01407E]  ">
                    Is It Off Plan or Ready to be Occupied?
                  </label>
                  {["Off Plan", "Ready"].map((option, index) => (
                    <label
                      key={index}
                      className="flex gap-3 items-center  text-[#313131] "
                    >
                      <input
                        type="radio"
                        value={option}
                        {...register("occupancyStatus")}
                        className="accent-[#01407E]"
                      />
                      {option}
                    </label>
                  ))}
                </div>

                <div className="flex-c gap-3 web-b-2">
                  <label className="text-[#01407E]  ">
                    What’s the Current Status?
                  </label>
                  {[
                    "Pre-Launch (EOI)",
                    "Launched / Selling",
                    "Under Construction",
                    "Completed",
                  ].map((status, index) => (
                    <label
                      key={index}
                      className="flex items-center gap-3 text-[#313131]"
                    >
                      <input
                        type="radio"
                        value={status}
                        {...register("currentStatus")}
                        className="accent-[#01407E]"
                      />
                      {status}
                    </label>
                  ))}
                </div>
              </div>

              <div className="w-full border-05p"></div>

              <div className="w-fit h-full flex-c gap-5 web-b-2">
                <label className="web-h-2">Licenses</label>
                <div className="w-full flex-c gap-4 lg:gap-3">
                  {/* <div className="flex justify-between gap-6 w-full min-w-[50%] lg:max-w-[65%]">
                                    <label className="min-w-[220px]">RERA Property Registration</label>
                                    <input type="file" onChange={(e) => handleFileChange(e, "reraApproval")} className="h-12 w-fit " />
                                </div> */}

                  {/* test */}

                  <div className="flex flex-wrap items-start lg:items-center gap-6 w-full min-w-[50%] gap-y-3">
                    <label className="min-w-[220px] web-b-2">
                      RERA Property Registration
                    </label>

                    <div className="flex flex-wrap items-center gap-3 w-full">
                      {/* Input for document name/info */}
                      <input
                        type="text"
                        {...register("reratile")}
                        className="h-12 px-2 bg-[#F5F5F5] border border-[#D8DCE0] rounded-md outline-none"
                      />

                      {/* Upload icon button */}
                      <label
                        htmlFor="rera-upload"
                        className="cursor-pointer ml-3 flex gap-3 w-fit items-center"
                      >
                        <img
                          src="/icons-svg/SVG-General/Document-upload.svg"
                          alt="upload"
                          className="h-5 w-5"
                        />
                        <input
                          id="rera-upload"
                          type="file"
                          onChange={(e) => handleFileChange(e, "reraApproval")}
                          className="hidden"
                        />
                        <span className="web-b-2 font-SeoulNamsan">
                          Upload RERA Approval
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-start lg:items-center gap-6 w-full min-w-[50%] gap-y-3">
                    <label className="min-w-[220px] whitespace-nowrap web-b-2">
                      Building Construction Permit
                    </label>

                    <div className="flex flex-wrap items-center gap-3 w-full">
                      {/* Input for document name/info */}
                      <input
                        type="text"
                        {...register("buildingPermittile")}
                        className="h-12 px-2 bg-[#F5F5F5] border border-[#D8DCE0] rounded-md outline-none"
                      />

                      {/* Upload icon button */}
                      <label
                        htmlFor="building-permit"
                        className="cursor-pointer ml-3 flex gap-3 w-fit items-center"
                      >
                        <img
                          src="/icons-svg/SVG-General/Document-upload.svg"
                          alt="upload"
                          className="h-5 w-5"
                        />
                        <input
                          id="building-permit"
                          type="file"
                          onChange={(e) =>
                            handleFileChange(e, "buildingPermit")
                          }
                          className="hidden"
                        />
                        <span className="web-b-2 font-SeoulNamsan">
                          Upload Building Permit
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* <div className="flex justify-between gap-6 w-full min-w-[50%] lg:max-w-[65%]">
                    <label className="min-w-[220px]">
                      Building Construction Permit
                    </label>
                    <input
                      type="file"
                      onChange={(e) => handleFileChange(e, "buildingPermit")}
                      className="h-12 w-fit"
                    />
                  </div>*/}
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[56px] bg-main-blue text-[#FFE6E6] text-center rounded-[4px] h-2b "
              >
                SAVE
              </button>
            </form>
          )}

          {/* // Development / Property  */}
          {show === showForm.Development && (
            <DevelopmentPropertyForm
              devValues={
                updateForm && dValues.current?.property
                  ? {...dValues.current.property}
                  : null
              }
              SubmitFC={(data) => development.current = data ?? null}
              changeTab={() => setShow(showForm.Location)}
            />
          )}

          {/* //  Location  */}
          {show === showForm.Location && (
            <LocationPropertyForm
              values={updateForm && dValues.current?.location ? dValues.current.location : null}
              SubmitFC={(data) => location.current = data}
              LatLng={{lat: dValues.current?.location.mapLocation?.lat as number, lng: dValues.current?.location.mapLocation?.lng as number }}
              changeTab={() => setShow(showForm.Features)}
            />
          )}

          {show == showForm.Features && (
            <FeaturesAmenities
              defValues={updateForm && dValues.current?.amenities ? (dValues.current.amenities as FeaturesState) : null}
              SubmitFC={(data) => features.current = data}
              changeTab={() => setShow(showForm.Gallery)}
            />
          )}

          {show == showForm.Gallery && (
            <PropertyImageUpload 
            defValues={updateForm && dValues.current?.gallery ? dValues.current?.gallery : null}
            SubmitFC={(data) => gallery.current = data} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Page;
