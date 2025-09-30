"use client";

// import Image from 'next/image';

const CommunitySection = () => {
  
    return (
        <div className="max-w-[1440px] w-full mx-auto p-[72px] bg-white  overflow-hidden flex max-md:flex-wrap justify-center gap-[72px]">
            {/* Text Section */}
            <div className=" max-w-[324px] min-w-[300px] w-full flex-c gap-4">
                <div className="h-2b text-[#AD0505] flex-c gap-2">
                    <h2>COMMUNITY</h2>
                    <div className="w-full border-[1px] border-[#D8DCE0]"></div>
                </div>
                <p className="text-black web-b-2 ">
                    Dubai Creek Harbour is a sustainable, walkable, and self-contained mega city real estate project in Dubai. The master development is situated along the banks of the momentous Dubai Creek. This iconic waterfront community is spread over 500 hectares of land, inhabiting 450 animal species. Beautiful promenades, walkways, and road connectivity make it one of the most walkable communities.
                </p>
                <p className="text-black web-b-2 ">
                    Moreover, Ras Al Khor Road (E44) and Nad Al Hamar Road (D62) are the main highways connecting the developing district with the neighbouring areas. The futuristic city, Dubai Creek Harbour, is a challenging project of Emaar Properties.
                </p>
                <div className="mt-6 flex flex-col gap-6 web-h-2">
                    <div className="flex justify-between items-center h-7">
                        <span className="text-[#0A0A0A] font-medium">Sales Insights</span>
                        <span className="text-[#0A0A0A] flex items-center gap-3">
                            9 
                            <img src="/icons-svg/SVG-Amenities-and-Features/Lock.svg" alt="lock" className="h-5 w-5"/>
                            <img src="/icons/rightArrowGrey.svg" alt="arrow"  />
                        </span>
                    </div>
                    <div className="w-full border-[1px] border-[#D8DCE0]"></div>
                    <div className="flex justify-between items-center pt-2 h-7">
                        <span className="text-[#0A0A0A] font-medium">Rental Insights</span>
                        <span className="text-[#0A0A0A] flex items-center gap-3">
                            9 
                            <img src="/icons-svg/SVG-Amenities-and-Features/Lock.svg" alt="lock" className="h-5 w-5" />
                            <img src="/icons/rightArrowGrey.svg" alt="arrow" />
                        </span>
                    </div>
                    <div className="w-full border-[1px] border-[#D8DCE0]"></div>
                </div>
            </div>

      { /* Map Section */}
      <div className="ml-2 w-full min-h-[400px] max-h-[720px] max-w-[900px] rounded-lg overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d317864.4660571576!2d55.193419148096865!3d25.03926518297613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1739888019371!5m2!1sen!2sin"
          className="w-full max-w-[900px] h-full max-h-[720px]" //height is diff form figma to match actual h of its left column
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  )
}

export default CommunitySection;
