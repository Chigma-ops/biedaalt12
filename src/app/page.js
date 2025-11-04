"use client";
import React from "react";
import Marquee from "react-fast-marquee";
import Loading from "@/components/Loading";

const Home = () => {
  return (
    <div className="bg-neutral-50 text-black selection:bg-teal-300 dark:bg-neutral-900 dark:text-white dark:selection:bg-pink-500 min-h-screen relative">
      <div className="flex flex-col md:flex-row items-center justify-between p-4 lg:px-6">
        <div className="flex w-full items-center justify-between md:justify-start">
          <a
            className="mr-2 flex items-center justify-center md:mr-6"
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
            <div className="ml-2 hidden md:block text-sm font-bold uppercase">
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

        <div className="hidden md:flex md:w-5/6 mr-0 md:mr-40 pr-0 md:pr-40 items-start">
          <input
            type="text"
            placeholder="Search for products..."
            className="text-md w-full rounded-lg border bg-white px-4 py-2 text-black placeholder:text-neutral-500 md:text-sm dark:border-neutral-800 dark:bg-transparent dark:text-white dark:placeholder:text-neutral-400"
          />
        </div>

        <div className="flex justify-end md:w-1/3 mt-4 md:mt-0">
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
      <div className="flex flex-col gap-10 p-4 md:p-10">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="h-[640px] w-full lg:w-[2000px] bg-black rounded-xl relative overflow-hidden p-40 hover:border border-blue-500">
            <a href="/product/t-shirt">
              <div className="flex justify-center items-center h-full">
                <img
                  src="https://cdn.shopify.com/s/files/1/0754/3727/7491/files/t-shirt-1.png?v=1689798965"
                  alt="T-shirt"
                  className="object-contain transform transition-transform duration-300 ease-in-out hover:scale-110 max-h-[640px]"
                />
              </div>
            </a>
            <div className="flex items-center rounded-full border bg-white/70 p-1 text-xs font-semibold text-black backdrop-blur-md dark:border-neutral-800 dark:bg-black/70 dark:text-white w-max mt-2">
              <h3 className="mr-4 flex-grow pl-2 text-nowrap">
                Acme Circles T-Shirt
              </h3>
              <p className="flex-none rounded-full bg-blue-600 p-2 text-white">
                $20.00
                <span className="ml-1">USD</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-10 w-full lg:w-auto">
            <div className="h-[300px] w-full md:w-[400px] bg-black rounded-xl relative overflow-hidden flex justify-center items-center p-6 hover:border border-blue-500">
              <a href="/product/t-shirt">
                <img
                  src="https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fbag-1-dark.png%3Fv%3D1689796304&w=1080&q=75"
                  alt="Bag"
                  className="object-contain transform transition-transform duration-300 ease-in-out hover:scale-110 max-h-[200px]"
                />
              </a>
              <div className="absolute bottom-4 left-4 flex items-center rounded-full border bg-white/70 p-1 text-xs font-semibold text-black backdrop-blur-md dark:border-neutral-800 dark:bg-black/70 dark:text-white cursor-pointer">
                <h3 className="mr-4 pl-2 text-nowrap">Acme Circles T-Shirt</h3>
                <a className="flex-none rounded-full bg-blue-600 p-2 text-white">
                  $20.00
                  <span className="ml-1">USD</span>
                </a>
              </div>
            </div>

            <div className="h-[300px] w-full md:w-[400px] bg-black rounded-xl relative overflow-hidden flex justify-center items-center p-6 hover:border border-blue-500">
              <a href="/product/t-shirt">
                <img
                  src="https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fcup-black.png%3Fv%3D1690003088&w=1080&q=75"
                  alt="Cup"
                  className="object-contain transform transition-transform duration-300 ease-in-out hover:scale-110 max-h-[200px]"
                />
              </a>
              <div className="absolute bottom-4 left-4 flex items-center rounded-full border bg-white/70 p-1 text-xs font-semibold text-black backdrop-blur-md dark:border-neutral-800 dark:bg-black/70 dark:text-white">
                <h3 className="mr-4 pl-2 text-nowrap">Acme Circles T-Shirt</h3>
                <p className="flex-none rounded-full bg-blue-600 p-2 text-white">
                  $20.00
                  <span className="ml-1">USD</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <Marquee speed={50}>
          <Loading />
        </Marquee>
      </div>
      <footer className="text-sm text-neutral-500 dark:text-neutral-400 p-10 flex flex-col md:flex-row justify-between items-start">
        <div className="flex flex-row gap-10 flex-wrap">
          <div>
            <a className="mr-2 flex items-center md:mr-6" href="/">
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
              <div className="ml-2 text-white font-bold uppercase">
                Acme Store
              </div>
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <a href="/" className="hover:text-black hover:underline text-white">Home</a>
            <a href="/about" className="hover:text-black hover:underline text-white">About</a>
            <a href="/Terms" className="hover:text-black hover:underline text-white">Terms & Conditions</a>
            <a href="/shipping" className="hover:text-black hover:underline text-white">Shipping & Return Policy</a>
            <a href="/Privacy" className="hover:text-black hover:underline text-white">Privacy</a>
            <a href="/FAQ" className="hover:text-black hover:underline text-white">FAQ</a>
          </div>
        </div>

        <div className="mt-4 md:mt-0">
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

      <div className="w-full bg-neutral-900 text-neutral-400 text-center flex flex-col md:flex-row justify-between items-center py-10 px-10 border-t border-neutral-800">
        © {new Date().getFullYear()} Acme Store. All rights reserved | view the source
        <p className="mt-2 md:mt-0 md:ml-auto">
          <a href="https://vercel.com" className="text-black dark:text-white">Created by ▲ Vercel</a>
        </p>
      </div>
    </div>
  );
};

export default Home;
