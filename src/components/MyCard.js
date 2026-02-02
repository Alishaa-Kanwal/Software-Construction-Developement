// components/MyCard.js
import React from "react";

export default function MyCard({ icon: Icon, title, description }) {
    return (
    <div className="bg-white text-black rounded-xl p-8 flex flex-col items-center shadow-lg">
        <Icon className="w-14 h-14 mb-4" />
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-center text-sm">{description}</p>
    </div>
    );
}
