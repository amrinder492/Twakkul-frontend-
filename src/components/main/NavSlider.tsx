"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
// import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
// import { Navigation, Pagination, Mousewheel, Keyboard } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react"; // Import icons
// import { Swiper as SwiperType } from "swiper"; //  Import Swiper type

interface Slide {
  src: string;
  label: string;
  route: string;
}

const NavSlider: React.FC = () => {
  const Path = usePathname();
  // const [slidesPerView, setSlidesPerView] = useState<number>(10);
  // const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);

  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const slides: Slide[] = [
    {
      src: "Burj_Khalifa_2 5.svg",
      label: "Burj Khalifa",
      route: "bruj_khalifa",
    },
    { src: "Palm_B 4.svg", label: "Palm Jumeirah", route: "palm" },
    {
      src: "Burj_alArab_B 2.svg",
      label: "Burj al Arab",
      route: "burj_al_arab",
    },
    {
      src: "Palm_Jebel_Ali.svg",
      label: "Palm Jebel Ali",
      route: "palm_jebel_ali",
    },
    { src: "yatch 1.svg", label: "Marina", route: "marina" },
    { src: "neighborhood (1) 1.svg", label: "Community", route: "community" },
    { src: "brand 1.svg", label: "Branded", route: "branded" },
    { src: "beach 1.svg", label: "Sea View", route: "sea_view" },
    { src: "chair 1.svg", label: "Beachfront", route: "beachfront" },
    { src: "canal 2.svg", label: "Canal", route: "canal" },
    { src: "forest 1.svg", label: "Forest", route: "forest" },
    { src: "sports 1.svg", label: "Sports", route: "sports" },
    { src: "train 1.svg", label: "Metro", route: "metro" },
    { src: "landing 1.svg", label: "Airport", route: "airport" },
  ];

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 1350) {
        setShowLeftArrow(false);
        setShowRightArrow(false); 
      } else {
        updateArrowVisibility();
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function updateArrowVisibility() {
    const el = scrollRef.current;
    if (!el) return;

    setShowLeftArrow(el.scrollLeft > 0);
    setShowRightArrow(el.scrollLeft + el.clientWidth < el.scrollWidth);
  }

  const handlePrev = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -200, behavior: "smooth" });
    }
  };

  const handleNext = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 200, behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full flex items-center justify-center">
      {/* Left Button */}
      {showLeftArrow && (
        <button
          onClick={handlePrev}
          className={`absolute left-0 z-10 bg-white shadow-md rounded-full p-1 md:p-2 hover:bg-gray-100 transition hidden md:block `}
        >
          <ChevronLeft className="h-6 w-6 text-gray-600" />
        </button>
      )}

      <div
        ref={scrollRef}
        onScroll={updateArrowVisibility}
        className={`w-full flex items-center [@media(min-width:1350px)]:justify-center gap-8 overflow-x-auto no-scrollbar px-9  `}
      >
        {slides.map((slide, index) => (
          <button
            key={index}
            // onClick={() => handleData(slide.route)}
            className={`flex flex-col items-center justify-center max-h-[68px] h-full w-fit py-2 space-y-1  `}
          >
            <img
              src={`/icons-svg/SVG-Filters-Property-Listing-Screens/${slide.src}`}
              // src="\icons\bruj_khalifa.svg"
              alt={slide.label}
              className={`max-h-[24px] max-w-[24px] mx-auto ${
                Path.includes(slide.route) ? " opacity-100" : " opacity-50"
              }`}
            />
            <div
              className={`web-b-4 text-center w-fit min-w-[50px] hori-c whitespace-nowrap overflow-hidden text-ellipsis   ${
                Path.includes(slide.route) &&
                "text-[#AD0505] text-shadow-[0px_1px_2px_0px_#0000003D]"
              } `}
            >
              {slide.label}
            </div>
          </button>
        ))}
      </div>

      {/* Right Button */}
      {showRightArrow && (
        <button
          onClick={handleNext}
          className="absolute right-0 z-10 bg-white shadow-md rounded-full p-1 md:p-2 hover:bg-gray-100 transition hidden md:block"
        >
          <ChevronRight className="h-6 w-6 text-gray-600" />
        </button>
      )}
    </div>
  );
};

export default NavSlider;

{
  /* 
    const swiperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    updateArrowVisibility();
  });

  useEffect(() => {
    const getSlidesPerView = (): number => {
      if (typeof window !== "undefined") {
        const width = window.innerWidth;
        if (width >= 1440) return 14; // ✅ 14 slides for 1440px screens
        if (width >= 1280) return 12; // Desktop
        if (width >= 1024) return 10; // Large tablets
        if (width >= 768) return 8; // Tablets
        if (width >= 640) return 6; // Small tablets
        if (width >= 480) return 5; // Large phones
        return 4; // Small phones
      }
      return 10; // Default for SSR
    };

    setSlidesPerView(getSlidesPerView());

    const handleResize = () => {
      setSlidesPerView(getSlidesPerView());
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleData = (e: string): void => {
    console.log(`category=${e}`);
    router.push(`/category/${e.toLowerCase().replace(/\s+/g, "-")}`); // ✅ Convert label to URL-friendly format
  };

  function updateArrowVisibility() {
    if (swiperRef.current) {
      setShowLeftArrow(!swiperRef.current.isBeginning);
      setShowRightArrow(!swiperRef.current.isEnd);
    }
  }

  useEffect(() => {
    const swiperInstance = swiperRef.current;
    if (swiperInstance) {
      swiperInstance.on("slideChange", updateArrowVisibility); // When slide changes, check arrows
      swiperInstance.on("touchMove", updateArrowVisibility); // Detect touch (mobile) scrolling
      swiperInstance.on("transitionEnd", updateArrowVisibility); // Detect animation end
    }

    return () => {
      if (swiperInstance) {
        swiperInstance.off("slideChange", updateArrowVisibility);
        swiperInstance.off("touchMove", updateArrowVisibility);
        swiperInstance.off("transitionEnd", updateArrowVisibility);
      }
    };
  }, []);

  const handlePrev = () => {
    if (swiperRef.current) {
      swiperRef.current?.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperRef.current) {
      swiperRef.current?.slideNext();
    }
  };
  */
}

{
  /* Swiper Container */
}
{
  /*} <div className="w-full px-10 mt-2 text-[#0A0A0A]">
 <Swiper
   onSwiper={(swiper) => {
     swiperRef.current = swiper
      updateArrowVisibility()
   }} // Assign Swiper instance to ref
   slidesPerView={slidesPerView}
   spaceBetween={0}
   mousewheel={true}
   keyboard={true}
   modules={[Navigation, Pagination, Mousewheel, Keyboard]}
   className="mySwiper"
 >
   {slides.map((slide, index) => (
     <SwiperSlide key={index}>
       <button
         // onClick={() => handleData(slide.route)}
         className="flex flex-col items-center justify-center max-h-[68px] h-full w-auto py-2 space-y-1"
       >
         <img
           src={`/icons-svg/SVG-Filters-Property-Listing-Screens/${slide.src}`}
           // src="\icons\bruj_khalifa.svg" 
           alt={slide.label}
           className={`max-h-[24px] max-w-[24px] mx-auto ${Path.includes(slide.route) ? ' opacity-100' : ' opacity-50'}`} />
         <div className={`web-b-4 text-center w-dvw max-w-[100px] hori-c  ${Path.includes(slide.route) && 'text-[#AD0505] text-shadow-[0px_1px_2px_0px_#0000003D]'} `}>
            // [0px_1px_2px_0px_#0000003D] 
           {slide.label}
         </div>
       </button>
     </SwiperSlide>
   ))}
 </Swiper>
</div> */
}
