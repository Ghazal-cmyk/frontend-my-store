// src/components/Footer.jsx
import React from "react";
import './Style.css';

import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-10">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-4">
        {/* معلومات التواصل */}
        <div className="mb-6 md:mb-0">
          <h1 className="text-xl font-bold mb-2">contact us  </h1>
          <div className="flex flex-col gap-2 text-gray-300">
            <a
              href="https://wa.me/0568870710"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-green-500 transition-colors"
            >
              <FaWhatsapp /> 0568870710
            </a>
            <a
              href="https://instagram.com/yourprofile"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-pink-500 transition-colors"
            >
              <FaInstagram /> @yourprofile
            </a>
            <a
              href="https://facebook.com/yourpage"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-blue-500 transition-colors"
            >
              <FaFacebook /> YourPage
            </a>
          </div>
        </div>

        {/* حقوق الملكية */}
        <div className="  text-gray-400 text-sm"
          style={{
            textAlign: "center"


          }}

        >
          &copy; 2025 YourShop. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
