

const SearchBarRevenueProperty=()=>{


    return(

        <div className="flex justify-center w-full h-[45px] gap-1 xl:gap-6">

            <div className="flex w-full flex-[0.5] max-w-[50%] h-[44px] rounded-[22px] items-center px-3 justify-between bg-[#F8F8F8] gap-2 border border-[#E6E6E6]">
                <img src="/icons/search-glass.svg" alt="search" className="w-[20px] h-[20px]"/>
                <input type="text" name="search" className="w-full h-full bg-transparent outline-none"/>
            </div>

            <div className=" flex-[0.5] flex justify-between  gap-3 px-2 xl:px-6">
                <div className="flex flex-col items-center w-fit h-[45px] gap-[4px]">
                    <img src="/icons/receive.svg" alt="Receive" className="w-[20px] h-[20px]"/>
                    <span className="font-PenumbraSansStd font-normal text-[11px] leading-[21px] tracking-[0.03em] align-bottom text-[#01407E]">Receive</span>
                </div>
                <div className="h-[34px] border-05p"></div>                
                <div className="flex flex-col items-center w-fit h-[45px] gap-[4px]">
                    <img src="/icons/expense.svg" alt="Expense" className="w-[20px] h-[20px]"/>
                    <span className="font-PenumbraSansStd font-normal text-[11px] leading-[21px] tracking-[0.03em] align-bottom text-[#01407E]">Expense</span>
                </div>
                <div className="h-[34px] border border-[#D8DCE0]"></div>                
                <div className="flex flex-col items-center w-fit h-[45px] gap-[4px]">
                    <img src="/icons/print.svg" alt="print" className="w-[20px] h-[20px]"/>
                    <span className="font-PenumbraSansStd font-normal text-[11px] leading-[21px] tracking-[0.03em] align-bottom text-[#01407E]">print</span>
                </div>
                <div className="h-[34px] border border-[#D8DCE0]"></div>                
                <div className="flex flex-col items-center w-fit h-[45px] gap-[4px]">
                    <img src="\icons\sharePlan.svg" alt="Share" className="w-[20px] h-[20px]"/>
                    <span className="font-PenumbraSansStd font-normal text-[11px] leading-[21px] tracking-[0.03em] align-bottom text-[#01407E]">Share</span>
                </div>
                <div className="h-[34px] border border-[#D8DCE0]"></div>                
                <div className="flex flex-col items-center w-fit h-[45px] gap-[4px]">
                    <img src="/icons/document-download.svg" alt="Download" className="w-[20px] h-[20px]"/>
                    <span className="font-PenumbraSansStd font-normal text-[11px] leading-[21px] tracking-[0.03em] align-bottom text-[#01407E]">Download</span>
                </div>
            </div>
        </div>
    )
}

export default SearchBarRevenueProperty;