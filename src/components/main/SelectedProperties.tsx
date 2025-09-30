"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const properties = [
  {
    id: 1,
    image: "/temp-images/property1.jpeg",
    name: "Property Name",
    location: "Location, City | Developer",
  },
  {
    id: 2,
    image: "/temp-images/property1.jpeg",
    name: "Property Name",
    location: "Location, City | Developer",
  },
  {
    id: 3,
    image: "/temp-images/property1.jpeg",
    name: "Property Name",
    location: "Location, City | Developer",
  },
  {
    id: 4,
    image: "/temp-images/property1.jpeg",
    name: "Property Name",
    location: "Location, City | Developer",
  },
  {
    id: 5,
    image: "/temp-images/property1.jpeg",
    name: "Property Name",
    location: "Location, City | Developer",
  },
  {
    id: 6,
    image: "/temp-images/property1.jpeg",
    name: "Property Name",
    location: "Location, City | Developer",
  },
  {
    id: 7,
    image: "/temp-images/property1.jpeg",
    name: "Property Name",
    location: "Location, City | Developer",
  },
  {
    id: 8,
    image: "/temp-images/property1.jpeg",
    name: "Property Name",
    location: "Location, City | Developer",
  },
  {
    id: 9,
    image: "/temp-images/property1.jpeg",
    name: "Property Name",
    location: "Location, City | Developer",
  },
  {
    id: 10,
    image: "/temp-images/property1.jpeg",
    name: "Property Name",
    location: "Location, City | Developer",
  },
];

const SelectedProperties = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction: string) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 500; // Adjust scroll distance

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
    <section className="py-8 pr-0 flex-c bg-white text-black border-b-[1px]">
      <div className="flex justify-between items-center h-7 px-1">
        <h2 className="web-h-0 my-auto px-8">Selected For You</h2>
        <Link href="#" className="text-[#AD0505] text-[12px] font-PenumbraSansStd my-auto gap-[6px] flex px-5 justify-center items-center">VIEW ALL
          <img src="\icons\rightArrow.svg" alt="rightarrow" className="w-[7px] h-[12px]" />
        </Link>
      </div>
      <div className="relative flex items-center group">
        {showLeftArrow && (
          <button
            onClick={() => scroll("left")}
            className="absolute hidden left-3 h-10 w-10 group-hover:flex justify-center items-center bg-[#38383860] rounded-full -mt-2 z-30 outline-none"
          >
            <img src="/icons/leftArrow.svg" alt="arrow" />
          </button>
        )}
        <div
          ref={scrollRef}
          className="flex py-4 h-[240px] overflow-scroll items-center gap-3 px-9 no-scrollbar scroll-smooth"
        >
          {properties.map((property) => (
            <div
              key={property.id}
              className="bg-white h-[208px]  overflow-hidden flex-shrink-0 w-[278px] rounded-[4px] border-[1px] space-y-2 border-[#D8DCE0] shadow-md"
            >
              <div className="relative w-full h-full max-h-[146px] ">
                <Image
                  src={property.image}
                  //   src='/temp-images/property1.jpeg'
                  alt={property.name}
                  // width={278}
                  // height={146}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="h-[47px] px-3 -space-y-[5px]">
                <h3 className="text-0a web-h-3">{property.name}</h3>
                <p className="text-gray-600 web-b-3 -mt-[5px]">
                  {property.location}
                </p>
              </div>
            </div>
          ))}
        </div>
        {showRightArrow && (
          <button
            onClick={() => scroll("right")}
            className="hidden absolute right-3 h-10 w-10 group-hover:flex justify-center items-center bg-[#38383860] rounded-full -mt-2 outline-none z-30"
          >
            <img
              src="/icons/leftArrow.svg"
              alt="arrow"
              className="rotate-180 w-3 h-fit"
            />
          </button>
        )}
      </div>

      {/* <div className="flex overflow-x-auto max-h-60 h-full py-4 space-x-3">
        {properties.map((property) => (
          <div key={property.id} className="bg-white overflow-hidden w-60 flex-shrink-0 max-w-[278px] rounded-sm border border-[#D8DCE0] shadow-md">
            <div className="w-full h-48"> */}
      {/* <Image src={property.image} alt={property.name} layout="fill" objectFit="cover" /> */}
      {/* </div>
            <div className="p-3 h-full">
              <h3 className="text-lg font-semibold">{property.name}</h3>
              <p className="text-gray-600 text-sm">{property.location}</p>
            </div>
          </div>
        ))}
      </div> */}
    </section>
  );
};

export default SelectedProperties;
