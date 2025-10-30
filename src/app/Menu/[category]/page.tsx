"use client"
import React from 'react';
import Image from 'next/image';
import { menuData } from '../../../../categoryData/categoryEach';
import Link from 'next/link';



const CategoryPage = () => {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
      {menuData.map((item) => (
        <div key={item.id} className='flex flex-col border-1 border-red-500 gap-4' >
          <Link href={`/Menu/Product/${item.id}`} key={item.id}>
          <Image src={item.img} alt={item.name} width={400} height={400} className='object-contain max-w-full h-[250px] ml-20 sm:ml-2 md:ml-10 my-4 justify-center items-center' />
          </Link>
          <div className='flex flex-row justify-between mx-4 my-4'>
            <h1 className='text-red-500 text-3xl font-bold'>{item.name}</h1>
            <Link href={`/Menu/Product/${item.id}`} key={item.id}>
            
            <button className="rounded-sm bg-red-500 text-black font-semibold px-6 py-2 hover:bg-red-400 transition">ADD TO CART</button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoryPage;
