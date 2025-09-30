import CRMNavbar from "@/components/Developer/crmNavbar";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="relative">
      <div className="w-full sticky top-[108px] z-50">
        <CRMNavbar />
      </div>
      <div className="w-full">{children}</div>
    </div>
  );
};

export default layout;
