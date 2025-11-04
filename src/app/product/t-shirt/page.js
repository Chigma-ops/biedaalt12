"use client";
import React from "react";

const Home = () => {
  const [selectedColor, setSelectedColor] = React.useState("");
  const [selectedSize, setSelectedSize] = React.useState("");

  return (
    <div className="bg-neutral-50 text-black selection:bg-teal-300 dark:bg-neutral-900 dark:text-white dark:selection:bg-pink-500 min-h-screen relative">
      <div className="flex items-center justify-between p-4 lg:px-6">
        <div className="flex w-full items-center">
          <div className="flex w-full">
            <a
              className="mr-2 flex w-full items-center justify-center md:w-auto lg:mr-6"
              href="/"
            >
              <div className="flex items-center justify-center border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-black h-[40px] w-[40px] rounded-xl">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Acme Store logo"
                  viewBox="0 0 32 28"
                  className="h-[16px] w-[16px] fill-black dark:fill-white"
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
                <a
                  className="text-neutral-500 underline-offset-4 hover:text-black hover:underline dark:text-neutral-400 dark:hover:text-neutral-300"
                  href="/search"
                >
                  All
                </a>
              </li>
              <li>
                <a
                  href="/search/shirts"
                  className="text-neutral-500 underline-offset-4 hover:text-black hover:underline dark:text-neutral-400 dark:hover:text-neutral-300"
                >
                  Shirts
                </a>
              </li>
              <li>
                <a
                  href="/search/sticker"
                  className="text-neutral-500 underline-offset-4 hover:text-black hover:underline dark:text-neutral-400 dark:hover:text-neutral-300"
                >
                  Stickers
                </a>
              </li>
            </ul>
          </div>

          <div className="hidden md:flex md:w-5/6 mr-40 pr-40 items-start">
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

      <div className="flex flex-col p-4 gap-10">
        <div className="h-[640px] w-full bg-black rounded-xl relative overflow-hidden flex flex-row p-20 hover:border border-blue-500">
          <a
            href="/product/t-shirt"
            className="flex justify-center items-center h-full w-full"
          >
            <img
              src="https://cdn.shopify.com/s/files/1/0754/3727/7491/files/t-shirt-1.png?v=1689798965"
              alt="T-shirt"
              className="object-contain transform transition-transform duration-300 ease-in-out hover:scale-110 max-h-[700px]"
            />
          </a>

          <div className="flex flex-col ml-6 h-auto w-auto p-1 gap-10">
            <div className="flex flex-col">
              <p className="text-3xl font-bold text-white text-nowrap">
                Acme Circles T-Shirt
              </p>
              <div className="flex items-center rounded-full border bg-white/70 p-1 text-xs font-semibold text-black backdrop-blur-md dark:border-neutral-800 dark:bg-black/70 dark:text-white w-max">
                <p className="flex rounded-full bg-blue-600 p-2 text-white">
                  $20.00
                  <span className="ml-1">USD</span>
                </p>
              </div>
            </div>

            <div className="flex h-[2px] w-full bg-gray-500"></div>

            <div className="flex flex-col gap-4">
              <p>Color</p>
              <div className="flex flex-row gap-2">
                <div
                  className={`rounded-full p-2 cursor-pointer ${
                    selectedColor === "White"
                      ? "ring-2 ring-blue-500"
                      : "bg-gray-900"
                  }`}
                  onClick={() => setSelectedColor("White")}
                >
                  White
                </div>
                <div
                  className={`rounded-full p-2 cursor-pointer ${
                    selectedColor === "Black"
                      ? "ring-2 ring-blue-500"
                      : "bg-gray-900"
                  }`}
                  onClick={() => setSelectedColor("Black")}
                >
                  Black
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <p>Size</p>
              <div className="flex flex-row gap-2">
                <div
                  className={`rounded-full p-2 cursor-pointer ${
                    selectedSize === "XS"
                      ? "ring-2 ring-blue-500"
                      : "bg-gray-900"
                  }`}
                  onClick={() => setSelectedSize("XS")}
                >
                  XS
                </div>
                <div
                  className={`rounded-full p-2 cursor-pointer ${
                    selectedSize === "S"
                      ? "ring-2 ring-blue-500"
                      : "bg-gray-900"
                  }`}
                  onClick={() => setSelectedSize("S")}
                >
                  S
                </div>
                <div
                  className={`rounded-full p-2 cursor-pointer ${
                    selectedSize === "XL"
                      ? "ring-2 ring-blue-500"
                      : "bg-gray-900"
                  }`}
                  onClick={() => setSelectedSize("XL")}
                >
                  XL
                </div>
                <div
                  className={`rounded-full p-2 cursor-pointer ${
                    selectedSize === "XSS"
                      ? "ring-2 ring-blue-500"
                      : "bg-gray-900"
                  }`}
                  onClick={() => setSelectedSize("XSS")}
                >
                  XSS
                </div>
              </div>
            </div>

            <div>
              <p className="text-gray-600 text-nowrap">
                60% combed ringspun cotton/40% polyester jersey tee.
              </p>
            </div>

            <div
              className={`flex p-3 w-auto h-auto rounded-full justify-center cursor-pointer ${
                selectedColor && selectedSize
                  ? "bg-blue-500"
                  : "bg-gray-600"
              }`}
            >
              Add to Cart
            </div>
          </div>
        </div>
      </div>

      <footer className="text-sm text-neutral-500 dark:text-neutral-400 p-10 flex flex-row justify-between items-start">
        <div className="flex flex-row gap-10">
          <a href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-black h-[40px] w-[40px] rounded-xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Acme Store logo"
                viewBox="0 0 32 28"
                className="h-[16px] w-[16px] fill-black dark:fill-white"
              >
                <path d="M21.5758 9.75769L16 0L0 28H11.6255L21.5758 9.75769Z"></path>
                <path d="M26.2381 17.9167L20.7382 28H32L26.2381 17.9167Z"></path>
              </svg>
            </div>
            <div className="ml-2 flex-none text-white font-bold uppercase">
              Acme Store
            </div>
          </a>

          <div className="flex flex-col gap-2">
            <a href="/" className="hover:underline hover:text-black">
              Home
            </a>
            <a href="/about" className="hover:underline hover:text-black">
              About
            </a>
            <a href="/Terms" className="hover:underline hover:text-black">
              Terms & Conditions
            </a>
            <a href="/shipping" className="hover:underline hover:text-black">
              Shipping & Return Policy
            </a>
            <a href="/Privacy" className="hover:underline hover:text-black">
              Privacy
            </a>
            <a href="/FAQ" className="hover:underline hover:text-black">
              FAQ
            </a>
          </div>
        </div>

        <div>
          <a
            className="flex h-8 w-max items-center justify-center rounded-md border border-neutral-200 bg-white text-xs text-black dark:border-neutral-700 dark:bg-black dark:text-white"
            href="https://vercel.com/templates/next.js/nextjs-commerce"
          >
            <div className="px-3">▲</div>
            <hr className="h-full border-r border-neutral-200 dark:border-neutral-700" />
            <span className="px-3">Deploy</span>
          </a>
        </div>
      </footer>

      <div className="w-full bg-neutral-900 text-neutral-400 text-center flex py-10 px-10 border-t border-neutral-800">
        © {new Date().getFullYear()} Acme Store. All rights reserved | view the
        source
        <p className="md:ml-auto">
          <a href="https://vercel.com" className="text-black dark:text-white">
            Created by ▲ Vercel
          </a>
        </p>
      </div>
    </div>
  );
};

export default Home;
