import DeveloperHeader from "@/components/Developer/DeveloperHeader";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
 
  return (
    <div>
      <DeveloperHeader />
      {children}
    </div>
  );
};

export default layout;
