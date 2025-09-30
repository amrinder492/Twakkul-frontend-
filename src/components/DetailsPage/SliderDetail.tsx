"use client";
import Image from "next/image";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

const slides: string[] = [
  "/temp-images/property1.jpeg",
  "/temp-images/property1.jpeg",
  "/temp-images/property1.jpeg",
  "/temp-images/property1.jpeg",
  "/temp-images/property1.jpeg",
  "/temp-images/property1.jpeg",
  "/temp-images/property1.jpeg",
  "/temp-images/property1.jpeg",
  "/temp-images/property1.jpeg",
];

// const SliderDetail: React.FC = () => {
//   return (
//     <div className="max-h-[520px] h-fit w-full max-w-[1440px] mx-auto">
//       <Swiper
//         modules={[
//           // Navigation,  Pagination,
//           Autoplay]}
//         spaceBetween={1}
//         slidesPerView='auto'
//         // slidesPerView={1}
//         // navigation
//         pagination={{ clickable: true }}
//         autoplay={{ delay: 3000 }}
//         loop={true}
//         className="rounded-lg"
//         breakpoints={{
//           640: { slidesPerView: 1 }, // 1 slide for small screens (mobile)
//           768: { slidesPerView: 2 }, // 2 slides for tablets
//           1024: { slidesPerView: 3 }, // 3 slides for desktops
//           1300: { slidesPerView: 3 }, // 3 slides for desktops
//         }}
//       >
//         {slides.map((src, index) => (
//           <SwiperSlide key={index}>
//             <div className="relative max-h-[520px] min-h-[300px] w-full">
//               <Image
//                 src={src}
//                 alt={`Slide ${index}`}
//                 layout="fill"
//                 objectFit="contain"
//                 className=""
//               />
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default SliderDetail;


import React from 'react'
import { useEffect, useRef, useState } from "react";


const SliderDetail = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction: string) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 800   // Adjust scroll distance

      if (direction === "left") {
        current.scrollLeft -= scrollAmount;
      } else {
        current.scrollLeft += scrollAmount;
      }
    }
  };

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth);
    }
  };

  useEffect(() => {
    checkScroll(); // Initial check
    const handleScroll = () => checkScroll();
    const container = scrollRef.current;
    
    if (container) {
      container.addEventListener("scroll", handleScroll);
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);
  
  return (
    <div className=" relative">
    <div ref={scrollRef} className="flex gap-2 overflow-x-auto w-full no-scrollbar scroll-smooth">
      {showLeftArrow && <button onClick={() => scroll('left')} className="absolute top-[40%] left-3 h-12 w-12 flex justify-center items-center bg-[#38383860] rounded-full -mt-2 z-30 outline-none">
          <img src="/icons/leftArrow.svg" alt="arrow" />
        </button>}
       {slides.map((src, index) => (
            // <div key={index} className="relative max-h-[350px] xl:max-h-[520px] min-h-[400px] min-w-[500px] w-full aspect-[1.61/1]">
            <div key={index} className="relative h-full min-h-[400px] min-w-[500px] w-full aspect-[1.61/1]">
              <Image
                src={src}
                alt={`Slide ${index}`}
                fill
                style={{objectFit:'cover'}}
                // objectFit="contain"
              />
            </div>
        ))}
        {showRightArrow && <button onClick={() => scroll('right')} className=" z-30 absolute top-[40%] right-3 h-12 w-12 flex justify-center items-center bg-[#38383860] rounded-full -mt-2 outline-none">
          <img src="/icons/leftArrow.svg" alt="arrow" className="rotate-180 w-3 h-fit" />
          </button>}
    </div>
    </div>
  )
}

export default SliderDetail
