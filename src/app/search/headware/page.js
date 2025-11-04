"use client";
import React from "react";

export default function Products() {
  const productsData = [
    {
        id: 4,
        title: "🚀 Free Shipping!",
        link: "/product/t-shirts",
        image:
          "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fcowboy-hat-black-1.png%3Fv%3D1690208765&w=1080&q=75",
      },
    {
        id: 11,
        title: "Cool Cap",
        link: "/product/t-shirt",
        image:
          "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fhat-1.png%3Fv%3D1690002833&w=1080&q=75",
      },
    {
        id: 15,
        title: "Cool Cap",
        link: "/product/t-shirt",
        image:
          "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fbaby-cap-black.png%3Fv%3D1690002570&w=1080&q=75",
      },
  ];

  return (
    <div className="bg-neutral-50 text-black selection:bg-teal-300 dark:bg-neutral-900 dark:text-white dark:selection:bg-pink-500 min-h-screen relative">
      <div className="flex items-center justify-between p-4 lg:px-6">
        <div className="flex w-full items-center">
          <div className="flex w-full">
            <a
              className="mr-2 flex w-full items-center justify-center md:w-auto lg:mr-6"
              href="/"
            >
              <div className="flex flex-none items-center justify-center border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-black h-[40px] w-[40px] rounded-xl">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Acme Store logo"
                  viewBox="0 0 32 28"
                  className="h-4 w-4 fill-black dark:fill-white h-[16px] w-[16px]"
                >
                  <path d="M21.5758 9.75769L16 0L0 28H11.6255L21.5758 9.75769Z"></path>
                  <path d="M26.2381 17.9167L20.7382 28H32L26.2381 17.9167Z"></path>
                </svg>
              </div>
              <div className="ml-2 flex-none text-sm font-bold uppercase md:hidden lg:block">
                Acme Store
              </div>
            </a>

            <ul className="hidden gap-6 text-sm md:flex md:items-center">
              <li>
                <a href="/search" className="text-neutral-500 underline-offset-4 hover:text-black hover:underline dark:text-neutral-400 dark:hover:text-neutral-300">
                  All
                </a>
              </li>
              <li>
                <a href="/search/shirts" className="text-neutral-500 underline-offset-4 hover:text-black hover:underline dark:text-neutral-400 dark:hover:text-neutral-300">
                  Shirts
                </a>
              </li>
              <li>
                <a href="/search/sticker" className="text-neutral-500 underline-offset-4 hover:text-black hover:underline dark:text-neutral-400 dark:hover:text-neutral-300">
                  Stickers
                </a>
              </li>
            </ul>
          </div>

          <div className="hidden flex md:flex md:w-5/6 mr-40 pr-40 items-start">
            <input
              type="text"
              placeholder="Search for products..."
              className="text-md w-full rounded-lg border bg-white px-4 py-2 text-black placeholder:text-neutral-500 md:text-sm dark:border-neutral-800 dark:bg-transparent dark:text-white dark:placeholder:text-neutral-400"
            />
          </div>

          <div className="flex justify-end md:w-1/3">
            <button aria-label="Open cart">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-md border border-neutral-200 text-black transition-colors dark:border-neutral-700 dark:text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  aria-hidden="true"
                  className="h-4 transition-all ease-in-out hover:scale-110"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                  ></path>
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>
      <div className="flex gap-10 px-5 py-10 mb-100">
      <div className="w-[15%]">
        <h2 className="text-lg font-bold mb-4 text-white">collections</h2>
        <ul className="space-y-2 text-white">
        <div className="flex flex-col gap-2">
          <a href="/search" className="cursor-pointer hover:text-blue-500 ">All</a>
          <a href="/search/bag" className="cursor-pointer hover:text-blue-500">Bags</a>
          <a href="/search/drinkware"className="cursor-pointer hover:text-blue-500">Drinkware</a>
          <a href="/search/electronics" className="cursor-pointer hover:text-blue-500">Electronics</a>
          <a href="/search/footware" className="cursor-pointer hover:text-blue-500">Footware</a>
          <a  className="cursor-pointer hover:text-blue-500 underline">Headware</a>
          <a href="/search/hoodie" className="cursor-pointer hover:text-blue-500">Hoodies</a>
          <a href="/search/jacket" className="cursor-pointer hover:text-blue-500">Jackets</a>
          <a href="/search/kids" className="cursor-pointer hover:text-blue-500">Kids</a>
          <a href="/search/pets" className="cursor-pointer hover:text-blue-500">Pets</a>
          <a href="/search/shirts" className="cursor-pointer hover:text-blue-500">Shirts</a>
          <a href="/search/sticker" className="cursor-pointer hover:text-blue-500">Stickers</a>
          </div>
        </ul>
      </div>
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {productsData.map((item) => (
           <a
           key={item.id}
           href={item.link}
           className="flex flex-col items-center bg-black p-4 rounded-xl shadow hover:shadow-lg transition hover:border-blue-500 hover:border"
         >
           <div className="relative w-[250px] h-[250px] flex items-center justify-center rounded-lg overflow-hidden">
             <img
               src={item.image}
               className="transition-transform duration-300 ease-in-out hover:scale-110"
             />
               <div className="absolute bottom-4 left-4 flex items-center rounded-full border bg-white/70 p-1 text-xs font-semibold text-black backdrop-blur-md dark:border-neutral-800 dark:bg-black/70 dark:text-white">
                  <h3 className="mr-4 pl-2 text-nowrap">Acme Circles T-Shirt</h3>
                  <p className="flex-none rounded-full bg-blue-600 p-2 text-white">
                    $20.00
                    <span className="ml-1">USD</span>
                  </p>
                </div>
           </div>
         </a>
        ))}
      </div>
      <div className="w-[15%]">
        <h2 className="text-sm mb-4 text-gray-600">Sort By:</h2>
        <ul className="space-y-2 text-white">
          <li className="cursor-pointer hover:text-blue-500 underline">Trending</li>
          <li className="cursor-pointer hover:text-blue-500">Last Arrivals</li>
          <li className="cursor-pointer hover:text-blue-500">
            Price: High to Low
          </li>
          <li className="cursor-pointer hover:text-blue-500">
            Price: Low to High
          </li>
        </ul>
      </div>
    </div>
      <div className="border h-full w-full bg-white"></div>
      <footer className="text-sm text-neutral-500 dark:text-neutral-400 p-10 flex flex-row justify-between items-start">
        <div className="flex flex-row gap-10">
          <div>
            <a
              className="mr-2 flex w-full items-center md:w-auto lg:mr-6"
              href="/"
            >
              <div className="flex flex-none items-center justify-center border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-black h-[40px] w-[40px] rounded-xl">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Acme Store logo"
                  viewBox="0 0 32 28"
                  className="h-4 w-4 fill-black dark:fill-white h-[16px] w-[16px]"
                >
                  <path d="M21.5758 9.75769L16 0L0 28H11.6255L21.5758 9.75769Z"></path>
                  <path d="M26.2381 17.9167L20.7382 28H32L26.2381 17.9167Z"></path>
                </svg>
              </div>
              <div className="ml-2 flex-none text-white font-bold uppercase">
                Acme Store
              </div>
            </a>
          </div>
          <div className="flex flex-col gap-2">
            <a className="block text-lg underline-offset-4 text-white hover:text-black hover:underline md:inline-block md:text-sm dark:hover:text-neutral-300" href="/">
              Home
            </a>
            <a className="block text-lg underline-offset-4 hover:text-black hover:underline md:inline-block md:text-sm dark:hover:text-neutral-300" href="/about">
              About
            </a>
            <a className="block text-lg underline-offset-4 hover:text-black hover:underline md:inline-block md:text-sm dark:hover:text-neutral-300" href="/Terms">
            Terms & Conditions
            </a>
            <a className="block text-lg underline-offset-4 hover:text-black hover:underline md:inline-block md:text-sm dark:hover:text-neutral-300" href="/shipping">
            Shipping & Return Policy
            </a>
            <a className="block text-lg underline-offset-4 hover:text-black hover:underline md:inline-block md:text-sm dark:hover:text-neutral-300" href="Privacy">
            Privacy
            </a>
            <a className="block text-lg underline-offset-4 hover:text-black hover:underline md:inline-block md:text-sm dark:hover:text-neutral-300" href="FAQ">
            FAQ
            </a>
          </div>
        </div>

        <div>
          <a
            className="flex h-8 w-max flex-none items-center justify-center rounded-md border border-neutral-200 bg-white text-xs text-black dark:border-neutral-700 dark:bg-black dark:text-white"
            href="https://vercel.com/templates/next.js/nextjs-commerce"
          >
            <div className="px-3">▲</div>
            <hr className="h-full border-r border-neutral-200 dark:border-neutral-700" />
            <span className="px-3">Deploy</span>
          </a>
        </div>
      </footer>
      <div className="w-full bg-neutral-900 text-neutral-400 text-center items-start flex py-10 px-10 border-t border-neutral-800">
        © {new Date().getFullYear()} Acme Store. All rights reserved | view the source 
        <p className="md:ml-auto">
        <a href="https://vercel.com" className="text-black dark:text-white">Created by ▲ Vercel</a>
        </p>
      </div>
    </div>
  );
};