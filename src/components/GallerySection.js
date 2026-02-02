// components/GallerySection.js
"use client";
import React from "react";

export default function GallerySection() {
  return (
    <div className="min-h-screen flex flex-col justify-center py-24 px-[70px] border-t border-gray-700">

      <h2 className="text-3xl font-serif font-bold mb-6">
        Services I Offer
      </h2>

      <p className="font-serif max-w-[1100px] mb-12 text-gray-200">
        Legendary assassin John Wick retired from his violent career after
        marrying the love of his life. But vengeance calls him back.
      </p>

      {/* Images Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <img
          src="/JW1.jpg"
          alt="Gallery 1"
          className="rounded-xl w-full h-[250px] object-cover"
        />
        <img
          src="/JW2.jpg"
          alt="Gallery 2"
          className="rounded-xl w-full h-[250px] object-cover"
        />
        <img
          src="/JW3.jpg"
          alt="Gallery 3"
          className="rounded-xl w-full h-[250px] object-cover"
        />
        <img
          src="/JW4.jpg"
          alt="Gallery 4"
          className="rounded-xl w-full h-[250px] object-cover"
        />
        <img
          src="/JW5.jpg"
          alt="Gallery 5"
          className="rounded-xl w-full h-[250px] object-cover"
        />
        <img
          src="/JW6.jpeg"
          alt="Gallery 6"
          className="rounded-xl w-full h-[250px] object-cover"
        />
      </div>
    </div>
  );
}
