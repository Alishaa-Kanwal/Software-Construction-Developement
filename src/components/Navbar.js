// components/Navbar.js
"use client";
import React from "react";
import Link from "next/link";

export default function Navbar() {
    return (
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
    );
}
