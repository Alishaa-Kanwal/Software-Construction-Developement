"use client";

import React from "react";
import Link from "next/link";

import { CiMedicalCross } from "react-icons/ci";
import { FaGears } from "react-icons/fa6";


export default function Page() {
  return (
    <div className="bg-[#050522] text-white">

      {/* ===================== PAGE 1 (FULL SCREEN HERO) ===================== */}
      <div className="min-h-screen flex flex-col">

        {/* Navbar */}
        <div className="flex justify-between items-center py-4 px-[70px]">
          <h1 className="text-xl font-bold">Next Js</h1>

          <div className="flex gap-4">
            <Link
              href="/services"
              className="bg-purple-500 px-[40px] py-[8px] rounded-full hover:bg-purple-600"
            >
              Services
            </Link>

            <button className="bg-blue-400 px-[50px] py-[8px] rounded-full hover:bg-blue-500">
              CV
            </button>
          </div>
        </div>

        {/* Hero Center */}
        <div className="flex-grow flex flex-col justify-center items-center w-[40%] m-auto text-center">
          <h1 className="text-blue-200 text-5xl font-serif font-bold">
            John Wick
          </h1>

          <h3 className="text-[22px] font-bold font-serif pt-3">
            Actor and Artist
          </h3>

          <p className="pt-4 font-serif text-gray-200">
            John Wick is a 2014 American neo-noir action thriller film directed
            by Chad Stahelski from a screenplay by Derek Kolstad.
          </p>

          {/* Social Icons */}
          <div className="flex gap-10 pt-6">
            <FaFacebookSquare className="w-8 h-8 cursor-pointer hover:text-blue-400" />
            <FaYoutube className="w-8 h-8 cursor-pointer hover:text-red-500" />
            <FaLinkedin className="w-8 h-8 cursor-pointer hover:text-blue-300" />
          </div>

          {/* Profile Image */}
          <div className="pt-10">
            <img
              src="/Knight.png"
              alt="Profile"
              className="rounded-full w-[200px] h-[200px] border-4 border-blue-300 object-cover"
            />
          </div>
        </div>
      </div>

      {/* ===================== PAGE 2 (SERVICES - 3 ICON CARDS) ===================== */}
      <div className="min-h-screen flex flex-col justify-center py-24 px-[70px] border-t border-gray-700">
        <h2 className="text-3xl font-serif font-bold mb-6">
          Services I Offer
        </h2>

        <p className="font-serif max-w-[1100px] mb-12 text-gray-200">
          Legendary assassin John Wick retired from his violent career after
          marrying the love of his life. But vengeance calls him back.
        </p>

        {/* 3 Cards Using MyCard Component */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <MyCard
            icon={CiMedicalCross}
            title="Medical Support"
            description="Providing emergency assistance and health care solutions."
          />

          <MyCard
            icon={FaFirstAid}
            title="First Aid Training"
            description="Professional first aid and rescue training for safety."
          />

          <MyCard
            icon={FaGears}
            title="Technical Services"
            description="Advanced support systems and custom technical solutions."
          />
        </div>
      </div>

      {/* ===================== PAGE 3 (IMAGES SECTION WITH SAME TEXT) ===================== */}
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
    </div>
  );
}
