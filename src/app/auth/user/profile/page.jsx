"use client";

import { useUser } from "@/contexts/UserContext";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation"; 

export default function UserProfile() {

  const router = useRouter();
  const { session, status, user } = useUser();
  if (status === "loading") {
    return <div className='min-h-screen flex justify-center items-center'>Loading...</div>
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
    {user && (
    <div className="bg-gray-100 pb-8">
      {/* MAIN CONTENT */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 px-4">
          {/* POST CARD */}
          {user?.stories.map((item, idx) =>{
          return (<div key={idx} className="bg-white p-5 rounded-lg shadow">
            <h3 className="font-semibold text-lg">{item?.title}</h3>
            <p className="text-gray-600 mt-2">{truncatedText(item?.content, 60)}</p>
            <p className="text-sm text-gray-400 mt-3 flex flex-row gap-3 items-center">
              <span>{new Date(item?.createdAt).toLocaleDateString("en-US", {year: "numeric", month: "short", day: "numeric"})}</span> •
            <span>{readingTime(item?.content)}</span></p>
          </div>)})}
      </div>
    </div>)}
    </div>
  );
}