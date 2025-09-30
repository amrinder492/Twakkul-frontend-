'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from "react";


// Dummy property data
const properties = [
  {
    name: 'Luxury Villa',
    location: 'New York, NY',
    developer: 'XYZ Builders',
    image: '/temp-images/property1.jpeg',
  },
  {
    name: 'Luxury Villa',
    location: 'New York, NY',
    developer: 'XYZ Builders',
    image: '/temp-images/property1.jpeg',
  },
  {
    name: 'Luxury Villa',
    location: 'New York, NY',
    developer: 'XYZ Builders',
    image: '/temp-images/property1.jpeg',
  },
  {
    name: 'Luxury Villa',
    location: 'New York, NY',
    developer: 'XYZ Builders',
    image: '/temp-images/property1.jpeg',
  },
  {
    name: 'Luxury Villa',
    location: 'New York, NY',
    developer: 'XYZ Builders',
    image: '/temp-images/property1.jpeg',
  },
  {
    name: 'Luxury Villa',
    location: 'New York, NY',
    developer: 'XYZ Builders',
    image: '/temp-images/property1.jpeg',
  },
  {
    name: 'Luxury Villa',
    location: 'New York, NY',
    developer: 'XYZ Builders',
    image: '/temp-images/property1.jpeg',
  },
  
];

export default function NewProperty() {
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHover, setIsHover] = useState(false)
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  
  const scroll = (direction: string) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 500   // Adjust scroll distance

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
    <div onMouseEnter={()=> { setIsHover(true)}} 
    onMouseLeave={()=> { setIsHover(false)}} 
    className="h-[324px] w-full border-1p p-3 px-1 sm:py-9 flex-c gap-4 ">

        <h3 className='text-[24px] leading-[28px] tracking-[1%] px-9'>
          New Properties
        </h3>

      {/* Scrollable Section */}
      <div className="w-full h-[208px] flex gap-3 items-center no-scrollbar group">
      {(showLeftArrow && isHover) && <button onClick={() => scroll('left')} className="absolute left-3 h-10 w-10 flex justify-center items-center bg-[#38383842] rounded-full -mt-1 z-50 outline-none duration-1000">
          <img src="/icons/leftArrow.svg" alt="arrow" className='h-full w-3' />
        </button>}
      <div ref={scrollRef} className="w-full h-[208px] flex gap-3 px-9 overflow-auto no-scrollbar scroll-smooth shadow-none">
        {properties.map((property, index) => (
        <div key={index + 1} className="w-[278px] h-full rounded-[4px] border-1p flex-c gap-2 bg-white  shadow-[0px_0px_18px_0px_#00000014]">
            <div className="relative h-[146px] w-[276px] mx-auto overflow-hidden rounded-t-[4px]">
                          <Image 
                          src={property.image}
                          alt={property.name}
                          fill
                          style={{objectFit:'cover' }}
                          />
                        </div>

            {/* Text Section */}
            <div className="w-full h-[47px] flex-c justify-between px-3">
              <h3 className='text-[17px] text-[#0A0A0A] leading-[28px] tracking-[1%]'>
              {property.name}
                </h3>
              <h4 className='text-[15px] text-[#717375] leading-[23px] tracking-[0%]'>
              {property.location} | {property.developer}
              </h4>
            </div>
          </div>
        ))}
      </div>
      {(showRightArrow && isHover) && <button onClick={() => scroll('right')} className="absolute right-3 h-10 w-10 flex justify-center items-center bg-[#38383842] rounded-full -mt-1 outline-none z-50 duration-1000">
          <img src="/icons/leftArrow.svg" alt="arrow" className="rotate-180 h-full w-3" />
          </button>}
      </div>
    </div>
  );
}
