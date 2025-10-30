"use client";
import React, { useState } from "react";

type AddToCartPanelProps = {
  price: number; // pass the product price
};

const AddToCartPanel = ({ price }: AddToCartPanelProps) => {
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => setQuantity((q) => q + 1);
  const handleRemove = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const total = price * quantity;

  return (
    <div className="flex flex-col items-center justify-center bg-white shadow-lg rounded-2xl p-6 w-full max-w-sm mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={handleRemove}
          className="w-10 h-10 flex items-center justify-center text-xl font-bold bg-gray-200 rounded-full hover:bg-gray-300 transition"
        >
          −
        </button>

        <span className="text-lg font-semibold w-8 text-center">{quantity}</span>

        <button
          onClick={handleAdd}
          className="w-10 h-10 flex items-center justify-center text-xl font-bold bg-gray-200 rounded-full hover:bg-gray-300 transition"
        >
          +
        </button>
      </div>

      <div className="text-lg font-semibold text-gray-700 mb-4">
        Total: <span className="text-red-500">{total} DA</span>
      </div>

      <button className="w-full bg-red-500 text-white font-semibold py-3 rounded-xl hover:bg-red-600 transition">
        Add to Cart
      </button>
    </div>
  );
};

export default AddToCartPanel;
