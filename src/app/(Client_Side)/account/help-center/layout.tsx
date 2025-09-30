import { ReactNode } from "react";

function Help({children}:{children:ReactNode}) {
  return (
    <>
      {/* Help component */}
      <div className="flex flex-col border w-full h-auto gap-6 py-10 px-[72px]">
        <div className="flex flex-col w-full gap-2">
          <span className="w-full font-PenumbraSansStd h-2b text-[#01407E]">
            Help Center
          </span>
          <div className="border w-full text-[#D8DCE0]"></div>
        </div>
        {children}       
      </div>
    </>
  );
}

export default Help;
