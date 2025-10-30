import React from "react";
import Image from "next/image";
import { menuData } from "../../../../../categoryData/categoryEach";
import AddToCartPanel from "@/app/Panel/AddToCartPanel";

export default function SingleProductPage() {
  const product = menuData[0]; // static item

  if (!product) {
    return (
      <div className="p-10 text-center text-red-500">
        ❌ No product data found
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row items-center md:items-start justify-center my-10 gap-10 px-6 md:px-20">
      {/* Image */}
      <div className="flex justify-center w-full md:w-1/2">
        <Image
          src={product.img}
          alt={product.name}
          width={350}
          height={350}
          className="rounded-2xl shadow-md object-cover max-w-full h-auto"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-col justify-between items-center md:items-start text-center md:text-left w-full md:w-1/2 gap-6">
        <h1 className="text-red-500 text-3xl md:text-4xl font-bold">{product.name}</h1>

        <p className="text-gray-700 text-md md:text-lg">{product.desc}</p>

        <h2 className="text-red-500 text-3xl md:text-4xl font-bold">
          {product.price} DA
        </h2>

        {/* Size buttons */}
        <div className="flex flex-wrap justify-center md:justify-start gap-4">
          <button className="text-sm md:text-base text-white bg-red-500 rounded-md px-4 py-2 hover:bg-red-600 transition-colors">
            Small
          </button>
          <button className="text-sm md:text-base text-white bg-red-500 rounded-md px-4 py-2 hover:bg-red-600 transition-colors">
            Medium
          </button>
          <button className="text-sm md:text-base text-white bg-red-500 rounded-md px-4 py-2 hover:bg-red-600 transition-colors">
            Large
          </button>
        </div>

        {/* Add to cart panel */}
        <div className="w-full md:w-3/4">
          <AddToCartPanel price={product.price} />
        </div>
      </div>
    </div>
  );
}
