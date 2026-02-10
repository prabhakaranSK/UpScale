"use client";
import Link from "next/link";
import Button from "../ui/Button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="text-2xl font-extrabold tracking-tight text-blue-700">
          UpScale <span className="text-gray-800">EduGov</span>
        </div>

        {/* Navigation */}
        <div className="flex items-center space-x-8 text-sm font-medium">

          {/* HOME */}
          <Link
            href="#home"
            className="relative text-gray-700 hover:text-blue-700 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-blue-700 after:transition-all hover:after:w-full"
          >
            Home
          </Link>

          {/* ABOUT */}
          <Link
            href="#about"
            className="relative text-gray-700 hover:text-blue-700 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-blue-700 after:transition-all hover:after:w-full"
          >
            About
          </Link>

          {/* FEATURES */}
          <Link
            href="#features"
            className="relative text-gray-700 hover:text-blue-700 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-blue-700 after:transition-all hover:after:w-full"
          >
            Features
          </Link>

          {/* CONTACT */}
          <Link
            href="#contact"
            className="relative text-gray-700 hover:text-blue-700 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-blue-700 after:transition-all hover:after:w-full"
          >
            Contact
          </Link>

          <Button href="/auth/login" text="Login" />
          <Button href="/auth/register" text="Register" />
        </div>
      </div>
    </nav>
  );
}
