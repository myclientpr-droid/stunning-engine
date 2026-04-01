"use client";

import { useUser } from "@/contexts/UserContext";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation"; 

export default function About() {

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
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 px-4 py-6 bg-gray-100">
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-lg shadow">
            <h2 className="font-semibold mb-3">About</h2>
            <p className="text-gray-600 text-sm">
              {user?.bio}
            </p>
            <p className="text-sm text-gray-500 mt-3">
              Joined{" "}
              {new Date(user?.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long"
              })}
            </p>
          </div>

          {/* STATS */}
          <div className="bg-white p-5 rounded-lg shadow">
            <h2 className="font-semibold mb-3">Activity</h2>
            <div className="flex justify-between text-sm">
              <span>Stories</span>
              <span className="font-semibold">{user?.stories.length}</span>
            </div>
            <div className="flex justify-between text-sm mt-2">
              <span>Updates</span>
              <span className="font-semibold">{user?.updates.length}</span>
            </div>
          </div>
        </div>
      </div>
)}