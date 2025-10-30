"use client";
import React from "react";
import { menuData } from "../../../MenuData/menuData";
import Link from "next/link";

const MenuPage = () => {
  return (
    <div className="flex flex-col md:flex-row justify-center items-center gap-10 mx-10 my-20 flex-wrap">
      {menuData.map((item) => (
        <div
          key={item.id}
          className="bg-cover bg-center w-[500px] h-[400px] flex flex-col justify-between p-8 rounded-2xl"
          style={{ backgroundImage: `url(${item.img})` }}
        >
          {/* Title */}
          <h1
            className="text-3xl font-bold uppercase"
            style={{ color: item.textColor }}
          >
            {item.title}
          </h1>

          {/* Description */}
          <p
            className="text-sm whitespace-pre-line mb-4"
            style={{ color: item.textColor }}
          >
            {item.desc}
          </p>

          {/* Button at bottom center */}
          <div className="flex justify-center">
            <Link href={item.url}>
              <button className="rounded-sm bg-yellow-500 text-black font-semibold px-6 py-2 hover:bg-yellow-400 transition">
                Explore Now
              </button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MenuPage;
