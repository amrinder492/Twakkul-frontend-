import { ReactNode } from "react";
import SideBar from "@/components/Developer/SideBarOfBooks";
import SearchBar from "@/components/Developer/small-components/SearchBar";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="w-full h-auto flex bg-[#F4F3EF]">
      <SideBar />
      <div className="max-h-screen flex flex-col w-full h-auto items-center pt-6 pb-12 px-14 gap-6 overflow-auto no-scrollbar">
        <SearchBar />
        {children}
      </div>
    </div>
  );
};

export default layout;
