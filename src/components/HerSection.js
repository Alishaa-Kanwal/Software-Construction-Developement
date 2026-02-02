// components/HeroSection.js
"use client";
import React from "react";
import { FaFacebookSquare, FaYoutube, FaLinkedin } from "react-icons/fa";

export default function HeroSection() {
    return (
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
    );
}
