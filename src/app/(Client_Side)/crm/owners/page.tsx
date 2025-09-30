import React from 'react'

const Page = () => {
  return (
    <div className='w-full flex gap-3'>
      <div className="max-w-[324px] w-full h-svh min-h-[70vh] overflow-y-auto no-scrollbar flex-c gap-6 bg-white mr-[30px] ml-9 pt-6"
      style={{ maxHeight: "calc(100vh - 148px)" }}>

        <div className="w-full flex-c gap-5">

          {/* // compo */}
          {Array(10).fill(0).map(() => {
            return <>  <div className="h-[72px] w-full flex">
              <div className="w-[270px] h-full flex gap-3 items-center">
                <img src="/temp-images/property1.jpeg" alt="logo" className='h-14 w-[92px] rounded-[3px] ' />

                <div className="py-[2px] -space-y-1 items-start flex flex-col">
                  <h4 className='web-h-2 text-black '>Property Name</h4>
                  <h5 className='web-b-3 text-[#717375]'>
                    The Palm, Dubai, UAE
                  </h5>
                  <h4 className='web-h-5 text-black'>
                    2 Bedroom apartment
                  </h4>
                </div>
              </div>

              <div className="w-12 h-[71px] flex-c justify-between items-end py-1 pt-2">
                <div className="w-6 h-6 flex justify-center items-center bg-[#0259B0] rounded-full text-white web-b-4">
                  12
                </div>
                <div className="b-2 text-[#717375]">16:42</div>
              </div>
            </div>

              <div className="border-05p "></div>
            </>
          })}



        </div>

      </div>

      <div className="w-full border-1p !border-t-0">

      </div>
    </div>
  )
}

export default Page
