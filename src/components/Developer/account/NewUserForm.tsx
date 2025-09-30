'use client'

import { useState } from "react";
import { useForm } from "react-hook-form";


type FormValues = {
    firstName: string;
    lastName: string;
    generalPermissions: Record<string, boolean>;
    documentPermissions: Record<string, boolean>;
};

const NewUserForm = ({ fc }: { fc: () => void }) => {

    const [isShow, setIsShow] = useState(true)
    const {  handleSubmit, register } = useForm<FormValues>({
        defaultValues: {
            firstName: "",
            lastName: "",
            generalPermissions: {},
            documentPermissions: {}
        }
    });

    const onSubmit = (data: FormValues) => {
        console.log("Form Data:", { data });
    };

    const handleShow = () => {
        setIsShow(false)
        fc()
    };

    const genral = [
        { text: "Full Access (Select All)", value: "general-full-access" },
        { text: "Update company information", value: "update-company-information" },
        { text: "Create and manage users", value: "create-manage-users" },
        { text: "Create and manage templates", value: "create-manage-templates" },
    ];
    
    const doc = [
        { text: "View", value: "doc-view" },
        { text: "Share", value: "doc-share" },
        { text: "Print", value: "doc-print" },
        { text: "Create", value: "doc-create" },
        { text: "Edit", value: "doc-edit" },
        { text: "Delete", value: "doc-delete" },
        { text: "Upload", value: "doc-upload" },
        { text: "Download", value: "doc-download" }
    ];

    return (
        // !Pending component is not completed
        <div className={`flex justify-center items-center max-h-[786px] overflow-auto ${!isShow && 'hidden'}`}>
            <form onSubmit={handleSubmit(onSubmit)} className="w-full h-fit bg-white rounded-2xl shadow-[0px_0px_18px_0px_#00000014] md:p-5 md:pb-9 p-3 pb-5 border-1p relative ">
                <button type="button" onClick={() => handleShow()} className="absolute top-5 right-5"><img src="/icons/cancel.svg" alt="cancel" /></button>
                <div className="w-full h-full rounded-[4px] px-8 pb-4 md:px-12 pt-2 md:pb-6 flex-c gap-6 md:gap-9">
                    <div className="flex-c w-full h-[45px] gap-2 pt-4 ">
                        <span className="h-2b text-[#01407E]">Users</span>
                        <div className="border-05p w-full"></div>
                    </div>

                    <div className="flex-c gap-2 ">
                        <div className="h-fit flex flex-wrap gap-1 md:gap-6 items-center">
                            <label className="web-b-2 text-0a w-24 ">First Name</label>
                            <input {...register('firstName')} className="outline-none w-full max-w-[300px] h-10 md:h-12 border-1p rounded-lg px-3" />
                        </div>
                        <div className="h-fit flex flex-wrap gap-1 md:gap-6 items-center">
                            <label className="web-b-2 text-0a w-24 ">Last Name</label>
                            <input {...register('lastName')} className="outline-none w-full max-w-[300px] h-10 md:h-12 border-1p rounded-lg px-3" />
                        </div>
                    </div>

                    <div className="border-05p w-full"></div>

                    <div className="w-full h-full flex-c gap-4 md:gap-6 text-0a ">
                        <h3 className="web-h-2 ">General</h3>
                        <div className="flex-c gap-2 sm:gap-4 ">
                            {genral.map(({text, value}, i) => (
                                <div key={i} className="flex items-center gap-3 h-[27px] web-b-2">
                                    <input type="checkbox" {...register(`generalPermissions.${value}` as const)} 
                                    />
                                    <label htmlFor={text}>{text}</label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="border-05p w-full"></div>

                    <div className="flex-c gap-4 md:gap-6 h-full">
                        <h3 className="web-h-2">Documents</h3>
                        <div className="flex-c gap-2 sm:gap-4 ">
                        <div  className="flex items-center gap-2">
                                        <input type="checkbox" {...register('documentPermissions.doc-full-access')}  />
                                        <label htmlFor='doc-full-access' className="web-b-2">Full Access (Select All)</label>
                                    </div>
                            <div className="flex flex-wrap items-center gap-9 gap-y-2">
                                {doc.map(({text, value}, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <input type="checkbox" {...register(`documentPermissions.${value}` as const)}  />
                                        <label htmlFor={text} className="web-b-2">{text}</label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/* <button type="submit" className="mt-6 px-4 py-2 bg-blue-600 text-white rounded">Submit</button> */}
                </div>
            </form>
        </div>
    );
};

export default NewUserForm;
