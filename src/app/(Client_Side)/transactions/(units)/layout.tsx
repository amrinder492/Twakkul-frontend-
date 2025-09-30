import React, { ReactNode } from "react";
import SideBar from '../../../../components/Developer/transectionSidebar';

const page = ({children}:{children:ReactNode}) => {
  return (
    <div className="w-full h-auto px-[36px] bg-[#F4F3EF]">
      <div className="flex w-auto h-full gap-[32px] overflow-hidden pt-8">
        <SideBar />
        {children}
      </div>
    </div>
  );
};

export default page;
