import SideBarOfAccount from "@/components/Developer/account/SideBarOfAccount";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <div
      className="flex w-full h-auto  bg-[#F8F8F8]"
      style={{ maxHeight: "calc(100vh - 108px)" }}
    >
      <div className="w-full max-w-[360px] overflow-auto no-scrollbar">
        <SideBarOfAccount />
      </div>

      <div
        className="w-full max-h-screen overflow-auto no-scrollbar"
        style={{ maxHeight: "calc(100vh - 108px)" }}
      >
        {children}
      </div>
    </div>
  );
};

export default layout;
