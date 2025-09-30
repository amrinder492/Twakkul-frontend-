import React from 'react'

// Define an enum for allowed "type" values
enum SellingType {
    All = "all",
    Active = "active",
    Expired = "expired",
  }

const Page = async ({params}:{ params : Promise<{ [key: string]: string | string[] | undefined }> }) => {
// const Page = ({params}:{params :{ selling?: string[] | undefined}}) => {

    // const [selling = 'selling', rawType] = await  params.selling || []

    const resolvedParams = await params; // Await the promise first
    const [selling = 'selling', rawType] = resolvedParams.selling as string[] || [];

    console.log(selling)

    // Validate type using a simple if statement
    let type: SellingType = SellingType.All;
    if (rawType === "active") type = SellingType.Active;
    else if (rawType === "expired") type = SellingType.Expired;

  return (
    <div className='w-full flex gap-6'>
        {/* // left side  */}
      <div className="w-[324px] h-svh flex-c gap-4 bg-white ml-10 pt-8">

        <div className="text-black heading-1 capitalize">
            {/* All { params.typeMsg} */} {type}
        </div>

        <div className="w-[324px] h-svh overflow-x-scroll no-scrollbar flex-c gap-6">

        {Array(10).fill(0).map((e, i) => {
            return <>
                <div id={String(i)} className="w-[324px] flex-c gap-6">
            {/* // compo */}
            <div className="h-[72px] w-full flex ">
                <div className="w-[270px] h-full flex gap-3 items-center">
                    <img src="/temp-images/property1.jpeg" alt="logo" className='h-14 w-[92px] rounded-[3px] ' />

                    <div className="py-[2px] h-[71px]">
                        <h4 className='web-h-2 text-00 mt-[1px] h-fit'>Property Name</h4>
                        <h5 className='text-[#717375] -mt-1 web-b-3 h-fit'>
                        The Palm, Dubai, UAE
                        </h5>
                        <h4 className='text-0a web-h-5 -mt-1 h-fit'>
                        2 Bedroom apartment
                        </h4>
                    </div>
                </div>

                <div className="w-12 h-[72px] flex-c justify-between items-end py-1">
                    <div className="w-6 h-6 bg-[#AD0505] rounded-full text-white flex items-center justify-center">
                        12
                    </div>
                    <div className="text-[13px] text-[#717375] leading-[18px] tracking-[-0.2%]">16:42</div>
                </div>

                </div>

                <div className="w-full h-12 bg-[#F4F3EF] border-1p bg-[0px_4px_8px_0px_#0000001F] rounded-lg text-[17px] leading-[28px] tracking-[1%] text-center py-2 shadow-md">
                View Listing
                </div>
        </div>

        <div id={String(i*1000)} className="border-05p "></div>
            </>
        })}

        </div>
      </div>

       {/* // right side  */}
       <div className="w-full h-dvh border-l"></div>
    </div>
  )
}

export default Page
