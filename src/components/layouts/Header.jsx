"use client";
import { assets } from "@/Assets/assets";
import Image from "next/image";
import Link from 'next/link';
import { Profile } from "@/components/ui/Profile";
import { FaPenNib, FaHome, FaUsers, FaCalendarAlt, FaBook } from "react-icons/fa";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navItems = [
    { name: "Home", href: "/", icon: <FaHome className="w-4 h-4" /> },
    { name: "Stories", href: "/stories", icon: <FaBook className="w-4 h-4" /> },
    { name: "Updates", href: "/updates", icon: <FaCalendarAlt className="w-4 h-4" /> },
  ];
  
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-amber-100/30 bg-gradient-to-r from-white via-amber-50/80 to-white backdrop-blur-md supports-[backdrop-filter]:bg-white/90">
        <div className="container mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex h-16 items-center justify-between">
            
            {/* Logo and Brand */}
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 to-rose-400 rounded-full opacity-0 group-hover:opacity-10 blur transition-opacity duration-300"></div>
                  <div className="relative flex items-center justify-center w-16 h-8 rounded-full bg-gradient-to-br from-amber-100 to-rose-50 border border-amber-200/50 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                    <Image 
                      src={assets.logo} 
                      width={48} 
                      height={24} 
                      className="w-12 h-6"
                      alt="Rohingya Youth Writers Logo"
                    />
                  </div>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:text-amber-700 hover:bg-amber-50/50 transition-all duration-200"
                >
                  <span className="text-amber-600 opacity-70 group-hover:opacity-100 transition-opacity">
                    {item.icon}
                  </span>
                  <span className="font-medium text-sm">{item.name}</span>
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </Link>
              ))}
            </nav>

            {/* Right Section - Profile & Mobile Menu */}
            <div className="flex items-center gap-4">
              {/* Call to Action Button */}
              <Link
                href="/stories/story/write"
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-white hover:from-amber-600 hover:to-rose-600 shadow-sm hover:shadow-md transition-all duration-200 group"
              >
                <FaPenNib className="w-4 h-4" />
                <span className="font-semibold text-sm">Write</span>
              </Link>

              {/* Profile */}
              <div className="relative">
                <Profile />
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg hover:bg-amber-50/50 transition-colors duration-200"
                aria-label="Toggle menu"
              >
                <span className={`w-6 h-0.5 bg-amber-600 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`w-6 h-0.5 bg-amber-600 my-1.5 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-6 h-0.5 bg-amber-600 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96' : 'max-h-0'}`}>
          <div className="border-t border-amber-100 bg-white/95 backdrop-blur-md px-4 py-3">
            <div className="space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:text-amber-700 hover:bg-amber-50/50 transition-colors duration-200 group"
                >
                  <div className="text-amber-600 group-hover:text-amber-700">
                    {item.icon}
                  </div>
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
              
              {/* Mobile CTA */}
              <Link
                href="/stories/story/write"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-3 mt-2 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-white hover:from-amber-600 hover:to-rose-600 shadow-sm transition-all duration-200"
              >
                <FaPenNib className="w-4 h-4" />
                <span className="font-semibold">Write</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Decorative Element */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-300 via-rose-400 to-amber-300 opacity-50"></div>
    </>
  );
};

export default Header;