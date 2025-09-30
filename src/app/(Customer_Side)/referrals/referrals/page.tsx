import React from 'react'

interface dataType{
  image : string;
  name:string;
  referrals : number;
  country :string;
  currency :string;
}
const page = () => {

  const data: dataType[] = [
    { image: "/temp-images/dcl.jpeg", name: "John Doe", referrals: 86230, country: "USA", currency: "SUNP" },
    { image: "/temp-images/dcl.jpeg", name: "Jane Smith", referrals: 75200, country: "UK", currency: "GBP" },
    { image: "/temp-images/dcl.jpeg", name: "Ali Khan", referrals: 59000, country: "UAE", currency: "AED" },
    { image: "/temp-images/dcl.jpeg", name: "Maria Lopez", referrals: 48200, country: "Spain", currency: "EUR" },
    { image: "/temp-images/dcl.jpeg", name: "Michael Chen", referrals: 36500, country: "China", currency: "CNY" },
    { image: "/temp-images/dcl.jpeg", name: "Emily Brown", referrals: 29000, country: "Canada", currency: "CAD" },
    { image: "/temp-images/dcl.jpeg", name: "Ahmed Hassan", referrals: 23000, country: "Egypt", currency: "EGP" },
    { image: "/temp-images/dcl.jpeg", name: "Sophia Martins", referrals: 19500, country: "Brazil", currency: "BRL" },
    { image: "/temp-images/dcl.jpeg", name: "Lucas Schmidt", referrals: 15000, country: "Germany", currency: "EUR" },
    { image: "/temp-images/dcl.jpeg", name: "Olivia Taylor", referrals: 12000, country: "Australia", currency: "AUD" },
    { image: "/temp-images/dcl.jpeg", name: "William Lee", referrals: 9000, country: "South Korea", currency: "KRW" },
    { image: "/temp-images/dcl.jpeg", name: "Ava Patel", referrals: 7500, country: "India", currency: "INR" },
    { image: "/temp-images/dcl.jpeg", name: "Noah Wilson", referrals: 6000, country: "South Africa", currency: "ZAR" },
    { image: "/temp-images/dcl.jpeg", name: "Isabella Gonzalez", referrals: 4800, country: "Mexico", currency: "MXN" },
    { image: "/temp-images/dcl.jpeg", name: "James Anderson", referrals: 3500, country: "UK", currency: "GBP" },
  ];
  return (
    <>
      <div className="w-full h-full p-9 pb-12 bg-[#F4F3EF] flex-c gap-6">

        {/* // First container */}
        <div className="w-full flex-c gap-2">

        {/* !Pending taks height is 64px of card and 104px when the current card is opend
            and border is red if the card is opend by default border is border-1*/}
        <div className="w-full h-[90px] md:h-[104px] rounded-lg border-1p py-3 px-5 md:py-5 md:px-8 bg-white !border-[#AD0505] flex justify-between items-center gap-3 text-[17px] leading-[27px] tracking-[-0.25%]">
          <div className="w-fit flex gap-4 items-center">
            {/* current tier opend avtar is 64px for previous tiers avtar is 44px */}
            <img src="/temp-images/dcl.jpeg" alt="image" className='md:h-16 h-12 md:w-16 w-12 rounded-full'/>
            <h3>You</h3>
          </div>
          <h4 className='text-right leading-[28px] tracking-[1%]'>
          86,230
          </h4>
        </div>

        <div className="w-full h-[90px] md:h-[104px] rounded-lg border-1p py-3 px-5 md:py-5 md:px-8 bg-white !border-[#AD0505] flex justify-between items-center gap-3 text-[17px] leading-[27px] tracking-[-0.25%]">
          <div className="w-fit flex gap-4 items-center">
            <img src="/temp-images/dcl.jpeg" alt="image" className='md:h-16 h-12 md:w-16 w-12 rounded-full'/>
            <div className="w-full flex flex-col gap-2">
              <h3>You</h3>
              <div className="w-full flex gap-2">
               <div className='h-3 w-3 rounded-full border-1p bg-[#AD0505] !border-[#AD0505]'></div>
               <div className='h-3 w-3 rounded-full border-1p '></div>
               <div className='h-3 w-3 rounded-full border-1p '></div>
               <div className='h-3 w-3 rounded-full border-1p '></div>
               <div className='h-3 w-3 rounded-full border-1p '></div>
               </div>
            </div>
          </div>
          <span className='text-right leading-[28px] tracking-[1%]'>
          <h4>86,230</h4>
          <h5  className='text-right text-[#AD0505] text-[13px] leading-[18px] tracking-[0%]'>SUNP</h5>
          </span>
        </div>


        </div>
        
          {/* // Second container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 grid-rows-5 gap-6">
          {/* !Pending Task: make the card width responsive to extend to the right margin */}
          {data.map((e ,i)=>{ return <div key={i} className=" bg-white w-full border-1p h-[182px] rounded-lg p-6 flex-c flex-shrink gap-6 items-center">
            <img 
              src={e.image} 
              alt="pic" 
              className='h-16 w-16 rounded-full ' 
              />

            <div className="w-full h-[46px] ">
              <span className='text-[17px] leading-[27px] tracking-[-0.25%] w-full flex justify-between'>
                <h3>
                  {e.name}
                </h3>
                <h3 className='leading-[28px] tracking-[1%]'>{e.referrals}</h3>
              </span>
              <span className='text-[13px] leading-[18px] tracking-[0%] w-full flex justify-between'>
                  <h3 className='text-[#717375]'>{e.country}</h3>
                  <h3 className='text-[#AD0505]'>{e.currency}</h3>
              </span>
            </div>
          </div>
        })}

        </div>
      </div>
    </>
  )
}

export default page
