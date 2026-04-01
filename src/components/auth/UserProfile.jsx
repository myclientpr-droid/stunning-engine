"use client";

import { signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { assets } from "@/Assets/assets";
import { useRouter, usePathname } from "next/navigation"; 

export default function UserProfile({ session, status, user }) {

  const router = useRouter();
  const pathname = usePathname();
  const linkClass = (path) => {
    return (
      `pb-2 ${
        pathname === path
        ? "text-blue-600 border-b-2 border-blue-600"
        : "text-gray-600 hover:text-black"
      }`
      )
  }
  
  if (status === "loading") {
    return (
<div className="bg-gray-100 min-h-screen pb-8 animate-pulse">

  {/* COVER */}
  <div className="max-w-5xl mx-auto bg-white shadow">

    <div className="relative h-64 bg-gray-200"></div>

    {/* PROFILE INFO */}
    <div className="relative px-6 pb-6">

      {/* Avatar */}
      <div className="absolute -top-16 left-6 w-32 h-32 bg-gray-300 rounded-full border-4 border-white"></div>

      <div className="ml-40 pt-4 flex flex-col md:flex-row md:items-center md:justify-between">

        <div>
          <div className="h-7 w-40 bg-gray-300 rounded"></div>
          <div className="h-4 w-28 bg-gray-200 rounded mt-2"></div>
        </div>

        <div className="flex gap-3 mt-3 md:mt-0">
          <div className="h-9 w-32 bg-gray-300 rounded"></div>
          <div className="h-9 w-32 bg-gray-300 rounded"></div>
        </div>

      </div>
    </div>

    {/* TABS */}
    <div className="border-t px-6">
      <div className="flex gap-8 py-3">
        <div className="h-6 w-24 bg-gray-300 rounded"></div>
        <div className="h-6 w-24 bg-gray-300 rounded"></div>
        <div className="h-6 w-24 bg-gray-300 rounded"></div>
      </div>
    </div>
  </div>
</div>);
  }

  if (!session) {
    router.push("/");
    return;
  }
  
  const truncatedText = (text, limit = 50) => {
    return text.length > limit ? text.slice(0, limit) + "..." : text;
  }
  const readingTime = (text) => {
    const words = text?.trim()?.split(/\s+/).length;
    const minutes = Math.ceil(words/ 200);
    return `${minutes} min read`
  }

  return (
    <div>
      {!user && (
<div className="bg-gray-100 min-h-screen pb-8 animate-pulse">

  {/* COVER */}
  <div className="max-w-5xl mx-auto bg-white shadow">

    <div className="relative h-64 bg-gray-200"></div>

    {/* PROFILE INFO */}
    <div className="relative px-6 pb-6">

      {/* Avatar */}
      <div className="absolute -top-16 left-6 w-32 h-32 bg-gray-300 rounded-full border-4 border-white"></div>

      <div className="ml-40 pt-4 flex flex-col md:flex-row md:items-center md:justify-between">

        <div>
          <div className="h-7 w-40 bg-gray-300 rounded"></div>
          <div className="h-4 w-28 bg-gray-200 rounded mt-2"></div>
        </div>

        <div className="flex gap-3 mt-3 md:mt-0">
          <div className="h-9 w-32 bg-gray-300 rounded"></div>
          <div className="h-9 w-32 bg-gray-300 rounded"></div>
        </div>

      </div>
    </div>

    {/* TABS */}
    <div className="border-t px-6">
      <div className="flex gap-8 py-3">
        <div className="h-6 w-24 bg-gray-300 rounded"></div>
        <div className="h-6 w-24 bg-gray-300 rounded"></div>
        <div className="h-6 w-24 bg-gray-300 rounded"></div>
      </div>
    </div>

  </div>
</div>
)}
    
    {user && (<div className="bg-gray-100 pb-8">

      {/* COVER */}
      <div className="max-w-5xl mx-auto bg-white shadow">

        <div className="relative h-64 bg-gray-300">
          {/* Cover placeholder */}
          <Image src={user?.avatar} alt="cover image" fill className='object-cover opacity-75'/>
        </div>

        {/* PROFILE INFO */}
        <div className="relative px-6 pb-6">

          {/* Avatar */}
          <div className="absolute -top-16 left-6 w-32 h-32 rounded-full border-4 border-white overflow-hidden">
            <Image
              src={user?.avatar}
              alt="avatar"
              fill
              className="object-cover"
            />
          </div>

          <div className="ml-40 pt-4 flex flex-col md:flex-row md:items-center md:justify-between">

            <div>
              <h1 className="text-2xl font-bold">{user?.name}</h1>
              <p className="text-gray-600">{user?.profession || "Writer"}</p>
            </div>

            <div className="flex gap-3 mt-3 md:mt-0">
              <Link
                href="/auth/user/edit-profile"
                className="px-4 py-2 bg-blue-600 text-white rounded-md"
              >
                Edit Profile
              </Link>

              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="px-4 py-2 bg-gray-200 rounded-md"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="border-t px-6">
          <div className="flex gap-8 py-3 font-medium text-gray-600">
            <Link href='/auth/user/profile' className={linkClass("/auth/user/profile")}>
              Stories
            </Link>
            <Link href='/auth/user/profile/updates' className={linkClass("/auth/user/profile/updates")}>Updates</Link>
            <Link href='/auth/user/profile/about' className={linkClass("/auth/user/profile/about")}>About</Link>
          </div>
        </div>
      </div>
    </div>)}
    </div>
  );
}