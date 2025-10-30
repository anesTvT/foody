"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";


const pictures = [
  {
    id: 1,
    title: "always fresh & always crispy & always hot",
    url: "/slide1.png",
  },
  {
    id: 2,
    title: "we deliver your order wherever you are in Algeria",
    url: "/slide2.png",
  },
  {
    id: 3,
    title: "the best pizza to share with your family",
    url: "/slide4.webp",
  },
];

const Slider = () => {
  const [curSlide, setCurSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurSlide((prev) => (prev === pictures.length - 1 ? 0 : prev + 1));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden border-b-2 border-b-red-400 w-full h-[500px]">
      {/* Slider wrapper */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${curSlide * 100}%)` }}
      >
        {pictures.map((pic) => (
          <div
            key={pic.id}
            className="flex flex-col md:flex-row shrink-0 w-full h-[500px]"
          >
            {/* text */}
            <div className="flex flex-col gap-6 items-center justify-center flex-1 text-center px-4">
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-red-500">
                {pic.title}
              </h1>
              <Link href="/Menu">
              
              <button className="rounded-sm bg-red-500 p-3 text-white hover:bg-red-600 transition">
                Order Now
              </button>
              </Link>
            </div>

            {/* image */}
            <div className="flex-1 relative w-full h-[300px] md:h-[500px]">
              <Image
                src={pic.url}
                alt={`slide-${pic.id}`}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        ))}
      </div>

      {/* Navigation dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
        {pictures.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurSlide(index)}
            className={`w-3 h-3 rounded-full ${
              curSlide === index ? "bg-red-500" : "bg-gray-300"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Slider;
