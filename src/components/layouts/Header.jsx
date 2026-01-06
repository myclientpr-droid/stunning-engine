"use client";
import { assets } from "@/Assets/assets";
import Image from "next/image";
import Link from 'next/link';

const Header = () => {
  
  return (
    <div className="py-2 px-5 md:px-12 lg:px-28 bg-zinc-100/90 fixed top-0 left-0 w-full z-50">
      <div className="flex justify-between times-center">
        <Link href='/admin'>
        <Image src={assets.logo} width={100} className="w-[100px] sm:w-[100px]" alt="logo image"/>
        </Link>
        <Link href="/">
        <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-2 sm:px-6 border border-solid border-black shadow-[-7px_5px_1px_#000]'>Get Started <Image src={assets.arrow} alt="arrow icon" /></button>
        </Link>
      </div>
    </div>
    )
}

export default Header;