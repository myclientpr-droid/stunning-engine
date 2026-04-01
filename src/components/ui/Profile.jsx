"use client";
import { signIn } from "next-auth/react";
import { assets } from "@/Assets/assets";
import Image from "next/image";
import { useUser } from "@/contexts/UserContext";
import Link from "next/link";

export const Profile = () => {
  const { session, status, profile } = useUser();
  
  if(status === "loading") return <div className='flex items-center'><p>Loading...</p></div>;
  if(!session) return <div className='flex items-center'>
    <button onClick={()=> signIn()} className='flex items-center gap-2 font-medium py-1 px-3 sm:py-2 sm:px-6 border border-solid border-black shadow-[-7px_5px_1px_#000]'>Get Started <Image src={assets.arrow} alt="arrow icon" /></button>
  </div>;
  
  const { user } =  session;
  
  return <div className="flex flex-row gap-3 justify-center items-center font-semibold">
    <Link href='/auth/user/profile' className='flex items-center gap-2 font-medium py-1 px-3 sm:py-2 sm:px-6 border border-solid border-black shadow-[-7px_5px_1px_#000]'>{user?.name?.split(" ").map(word => word[0]).join("")} <Image src={assets.arrow} alt="arrow icon" /></Link>
  </div>
}