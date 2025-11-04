import React from "react";
import Link from "next/link";

export default function Loading() {
  const loadingData = [
    {
      id: 1,
      title: "🔥 Hello — New Arrivals Just Landed!",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles/hoodie-1.png%3Fv%3D1690003482&w=1080&q=75",
    },
    {
      id: 2,
      title: "👕 Trendy T-Shirts | 👜 Stylish Bags | ☕ Cool Cups",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles/baby-onesie-beige-1.png%3Fv%3D1690002632&w=1080&q=75",
    },
    {
      id: 3,
      title: "✨ Shop Now at Acme Store ✨",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles/baby-cap-black.png%3Fv%3D1690002570&w=1080&q=75",
    },
    {
      id: 4,
      title: "🚀 Free Shipping on All Orders Above $50!",
      link: "/product/t-shirt",
      image:
        "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles/mug-1.png%3Fv%3D1690003527&w=1080&q=75",
    },
  ];

  return (
    <div className="w-full py-10 px-10 bg-neutral-900 text-white flex flex-row flex-wrap items-center justify-start gap-6 rounded-xl">
      {loadingData.map((item) => (
        <Link
          key={item.id}
          href={item.link}
          className="flex flex-col items-center gap-2 whitespace-nowrap"
        >
          <div className="relative bg-black flex items-center justify-center rounded-xl p-2 hover:border border-blue-500 overflow-hidden">
            <img
              src={item.image}
              alt={item.title}
              className="w-[380px] h-[200px] object-contain transform transition-transform duration-300 ease-in-out hover:scale-110 rounded-md"
            />
            <div className="absolute bottom-3 left-3 flex items-center rounded-full border bg-white/70 p-1 text-xs font-semibold text-black backdrop-blur-md dark:border-neutral-800 dark:bg-black/70 dark:text-white">
              <h3 className="mr-4 pl-2">Acme Circles T-Shirt</h3>
              <p className="flex-none rounded-full bg-blue-600 px-2 py-1 text-white">
                $20.00 <span className="ml-1">USD</span>
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
