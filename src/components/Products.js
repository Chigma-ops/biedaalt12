"use client";
import React from "react";

export default function Products() {
  const productsData = [
    {
      id: 1,
      title: "Hello — New Arrivals Just Landed!",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fkeyboard.png%3Fv%3D1690003507&w=1080&q=75",
    },
    {
      id: 2,
      title: "Trendy T-Shirts",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Ft-shirt-color-black.png%3Fv%3D1690003675&w=1080&q=75",
    },
    {
      id: 3,
      title: "Shop Now",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fhoodie-1.png%3Fv%3D1690003482&w=1080&q=75",
    },
    {
      id: 4,
      title: "Free Shipping!",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fcowboy-hat-black-1.png%3Fv%3D1690208765&w=1080&q=75",
    },
    {
      id: 5,
      title: "Leather Bag",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Ft-shirt-1.png%3Fv%3D1689798965&w=2048&q=75",
    },
    {
      id: 6,
      title: "Cool Cap",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Ft-shirt-spiral-1.png%3Fv%3D1690003571&w=1080&q=75",
    },
    {
      id: 7,
      title: "Sticker",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fsticker.png%3Fv%3D1690003619&w=1080&q=75",
    },
    {
      id: 8,
      title: "Mug",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fmug-1.png%3Fv%3D1690003527&w=1080&q=75",
    },
    {
      id: 9,
      title: "Cool Cap",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fshoes-1.png%3Fv%3D1690004109&w=1080&q=75",
    },
    {
      id: 10,
      title: "Cool Cap",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fsticker-rainbow.png%3Fv%3D1690003602&w=1080&q=75",
    },
    {
      id: 11,
      title: "Cool Cap",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fhat-1.png%3Fv%3D1690002833&w=1080&q=75",
    },
    {
      id: 12,
      title: "Cool Cap",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fdog-sweater-1.png%3Fv%3D1690003132&w=1080&q=75",
    },
    {
      id: 13,
      title: "Cool Cap",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fcup-black.png%3Fv%3D1690003088&w=1080&q=75",
    },
    {
      id: 14,
      title: "Cool Cap",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fbomber-jacket-army.png%3Fv%3D1690002722&w=1080&q=75",
    },
    {
      id: 15,
      title: "Cool Cap",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fbaby-cap-black.png%3Fv%3D1690002570&w=1080&q=75",
    },
    {
      id: 16,
      title: "Cool Cap",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fbag-1-dark.png%3Fv%3D1689796304&w=1080&q=75",
    },
    {
      id: 17,
      title: "Cool Cap",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fpacifier-1.png%3Fv%3D1690003544&w=1080&q=75",
    },
    {
      id: 18,
      title: "Cool Cap",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fbaby-onesie-beige-1.png%3Fv%3D1690002632&w=1080&q=75",
    },
  ];

  return (
    <div className="flex gap-10 px-5 py-10">
      <div className="w-[15%]">
        <h2 className="text-lg font-bold mb-4 text-white">Collections</h2>
        <div className="flex flex-col gap-2 text-white">
          <a className="cursor-pointer hover:text-blue-500 underline">All</a>
          <a href="/search/bag" className="cursor-pointer hover:text-blue-500">
            Bags
          </a>
          <a
            href="/search/drinkware"
            className="cursor-pointer hover:text-blue-500"
          >
            Drinkware
          </a>
          <a
            href="/search/electronics"
            className="cursor-pointer hover:text-blue-500"
          >
            Electronics
          </a>
          <a
            href="/search/footware"
            className="cursor-pointer hover:text-blue-500"
          >
            Footware
          </a>
          <a
            href="/search/headware"
            className="cursor-pointer hover:text-blue-500"
          >
            Headware
          </a>
          <a
            href="/search/hoodie"
            className="cursor-pointer hover:text-blue-500"
          >
            Hoodies
          </a>
          <a
            href="/search/jacket"
            className="cursor-pointer hover:text-blue-500"
          >
            Jackets
          </a>
          <a href="/search/kids" className="cursor-pointer hover:text-blue-500">
            Kids
          </a>
          <a href="/search/pets" className="cursor-pointer hover:text-blue-500">
            Pets
          </a>
          <a
            href="/search/shirts"
            className="cursor-pointer hover:text-blue-500"
          >
            Shirts
          </a>
          <a
            href="/search/sticker"
            className="cursor-pointer hover:text-blue-500"
          >
            Stickers
          </a>
        </div>
      </div>
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {productsData.map((item) => (
          <a
            key={item.id}
            href={item.link}
            className="flex flex-col items-center bg-black p-4 rounded-xl shadow hover:shadow-lg transition hover:border-blue-500 hover:border relative"
          >
            <div className="w-[250px] h-[250px] flex items-center justify-center rounded-lg overflow-hidden relative">
              <img
                src={item.image}
                alt={item.title}
                className="object-contain transition-transform duration-300 ease-in-out hover:scale-110"
              />
              <div className="absolute bottom-3 left-3 flex items-center rounded-full border bg-white/70 p-1 text-xs font-semibold text-black backdrop-blur-md dark:border-neutral-800 dark:bg-black/70 dark:text-white">
                <h3 className="mr-4 pl-2">{item.title}</h3>
                <p className="flex-none rounded-full bg-blue-600 px-2 py-1 text-white">
                  $20.00 <span className="ml-1">USD</span>
                </p>
              </div>
            </div>
          </a>
        ))}
      </div>
      <div className="w-[15%]">
        <h2 className="text-sm mb-4 text-gray-400">Sort By:</h2>
        <ul className="space-y-2 text-white">
          <li className="cursor-pointer hover:text-blue-500 underline">
            Trending
          </li>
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
  );
}
