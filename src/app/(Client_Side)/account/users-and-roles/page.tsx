"use client";
import NewUserForm from "@/components/Developer/account/NewUserForm";
import React, { useEffect, useState } from "react";

const Page = () => {
  const [showForm, setShowForm] = useState(false);
  const info = [
    { label: "Manager", placeholder: "Unrestricted access to all modules." },
    {
      label: "Property Executive Global",
      placeholder:
        "Access all modules except reports, settings and book keeping.",
    },
    {
      label: "Property Executive Limited",
      placeholder:
        "Access all modules of assigned buyer except reports, settings and book keeping.",
    },
    {
      label: "Admin Staff",
      placeholder: "Add or update property listing and inventory.",
    },
    { label: "Accountant", placeholder: "Access to book keeping." },
  ];

  // Sample Data
  const data = [
    {
      userName: "User Name",
      role: "Property Executive Global",
      date: "27 Sep 24",
    },
    {
      userName: "User Name",
      role: "Property Executive Global",
      date: "27 Sep 24",
    },
    {
      userName: "User Name",
      role: "Property Executive Global",
      date: "27 Sep 24",
    },
    {
      userName: "User Name",
      role: "Property Executive Global",
      date: "27 Sep 24",
    },
    {
      userName: "User Name",
      role: "Property Executive Global",
      date: "27 Sep 24",
    },
  ];

  const handleClick = () => {
    console.log("btn clicked");
  };

  const handleShow = () => {
    setShowForm(!showForm);
  };

  useEffect(() => {
    if (showForm) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [showForm]);

  return (
    <div className="bg-[#F4F3EF] w-full border-1p px-5 sm:px-10 lg:px-[72px] py-4 sm:py-8 lg:py-12 lg:pt-10 flex-c gap-6 ">
      <div className="flex-c w-full h-fit gap-2 ">
        <span className="h-2b text-[#01407E]">Users</span>
        <div className="border-05p w-full"></div>
      </div>

      {/* // table  */}
      <div className="w-full overflow-x-auto">
        <table className="w-full bg-white ">
          {/* Table Header */}
          <thead className="bg-[#F4F6F9] text-[#01407E] font-PenumbraSansStd">
            <tr className="bg-[#01407E] text-white link-2 px-6">
              <th className="py-3 pl-3 w-10">
                <img
                  src="/icons/tick-square.svg"
                  alt="icon"
                  className="h-5 w-5"
                />
              </th>
              <th className="p-3 pl-6 min-w-16 text-left cursor-pointer"><span>&#x25b2;</span> User</th>
              <th className="p-3 pl-6 min-w-16 text-left cursor-pointer"><span>&#x25b2;</span> User role</th>
              <th className="p-3 pl-6 min-w-32 text-left cursor-pointer"><span>&#x25b2;</span> Date</th>
              <th className="p-3 pl-6 min-w-28 text-left cursor-pointer"><span>&#x25b2;</span> ACTION</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="space-y-6 ">
            <tr className=" bg-[#F4F3EF]">
              <td className="p-3"></td>
              <td className="p-3"></td>
              <td className="p-3"></td>
              <td className="p-3"></td>
              <td className="p-3"></td>
            </tr>
            {data.map((row, index) => (
              <>
                <tr
                  key={index}
                  className={`border-b web-b-2 h-5 items-center bg-white rounded-[4px]`}
                >
                  <td className="py-6 pl-3 w-10">
                    <img
                      src="/icons/tick-square-black.svg"
                      alt="icon"
                      className="text-white h-5 w-5 "
                    />
                  </td>
                  <td className="p-6">
                    <div className="w-full h-5 flex items-center gap-5 ">
                      <img
                        src="/temp-images/property1.jpeg"
                        alt=""
                        className="h-12 w-12 rounded-full  "
                      />
                      <h4 className="web-b-2 text-0a ">{row.userName}</h4>
                    </div>
                  </td>
                  <td className="p-6">{row.role}</td>
                  <td className="p-6">{row.date}</td>
                  <td
                    onClick={() => handleClick()}
                    className="p-6 text-[#01407E] cursor-pointer flex justify-start"
                  >
                    <div className="w-auto flex gap-6">
                      <img
                        src="/icons/edit.svg"
                        alt="icon"
                        className="h-6  ml-auto"
                      />
                      <img
                        src="/icons/delete.svg"
                        alt="icon"
                        className="h-6  ml-auto"
                      />
                    </div>
                  </td>
                </tr>

                {index < ( data.length - 1 )  && <tr key={index + 100} className=" bg-[#F4F3EF]">
                  <td className="p-1"></td>
                  <td className="p-1"></td>
                  <td className="p-1"></td>
                  <td className="p-1"></td>
                  <td className="p-1"></td>
                </tr>}
              </>
            ))}
          </tbody>
        </table>
      </div>

      {/* // Roles  */}
      <div className="flex-c w-full h-fit gap-2 mt-4">
        <span className="h-2b text-[#01407E]">Roles</span>
        <div className="border-05p w-full"></div>
      </div>

      <div className="w-full flex-c gap-2">
        <div className="flex-c border w-full h-[80px] gap-4 p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px] ">
          <div className="flex flex-col w-full justify-between h-[36px] gap-[8px] md:h-auto md:gap-[6px]">
            <div className="h-[28px] w-full flex justify-between gap-[12px] hover:cursor-pointer md:h-auto md:gap-[8px]">
              <span className="web-h-3">New User Role</span>
              <button onClick={() => handleShow()}>
                <img
                  src="/icons/pluse.svg"
                  alt="pluse"
                  className="h-[24px] w-[24px] md:h-[20px] md:w-[20px]"
                />
              </button>
            </div>
            <div className="w-full border-05p"></div>
          </div>
        </div>

        {showForm && (
          <div
            className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
            onClick={() => setShowForm(false)}
          >
            <div className="max-w-[1064px] w-full">
              <NewUserForm fc={handleShow} />
            </div>
          </div>
        )}

        {info.map((e, i) => {
          return (
            <div
              key={i}
              className="flex-c border w-full h-[123px] gap-3 p-[24px_36px_20px_36px] border-[#E6E6E6] bg-[#FFFFFF] rounded-[4px] md:h-auto max-md:p-[20px_24px_16px_24px] md:gap-4"
            >
              <div className="flex flex-col w-full justify-between h-[36px] gap-[8px] md:h-auto md:gap-[6px]">
                <div className="h-[28px] w-full flex justify-between gap-[12px] hover:cursor-pointer md:h-auto md:gap-[8px]">
                  <span className="web-h-3">{e.label}</span>
                  <img
                    src="/icons/edit.svg"
                    alt="edit"
                    className="h-[24px] w-[24px] md:h-[20px] md:w-[20px]"
                  />
                </div>
                <div className="w-full border-05p"></div>
              </div>
              <span className="h-[27px] w-full font-SeoulNamsan web-b-2 text-[#717375]">
                {e.placeholder}
              </span>
            </div>
          );
        })}
      </div>

      <button className="w-full h-12 rounded-lg p-1 bg-main-blue text-center shadow-[0px_4px_8px_0px_#0000001F] h-2b  text-[#FFE6E6] !font-PenumbraSansStd">
        Save
      </button>
    </div>
  );
};

export default Page;
