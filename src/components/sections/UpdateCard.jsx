"use client"
import Image from "next/image";
import Link from "next/link";
import { assets } from "@/Assets/assets";
import { formatDistanceToNowStrict } from "date-fns";
import useUpdateStatus from "@/components/ui/useUpdateStatus";
import { useEffect, useState } from "react";


const UpdateCard = ({updates, error}) => {
  const truncatedText = (text, limit = 100) => {
    return text.length > limit ? text.slice(0, limit) + "..." : text;
  }
  const formattedText = (text) => {
    return text.split(/[_-]/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")
  }
  const xTimeAgo = (date) => formatDistanceToNowStrict(new Date(date), { addSuffix: true });
  

const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);
}, []);
  
  return (
    <>
      <section className="text-gray-600 body-font">
  <div className="container px-5 py-12 mx-auto">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6 ">
      { updates.map((update, idx) => {
        return (
      <div className="sm:col-span-1 rounded-xl" key={idx}>
        <div className="h-full border-2 border-gray-50 border-opacity-60 rounded-t-xl overflow-hidden bg-white">
          <Image className="h-48 w-full object-cover object-center rounded-xl" src={update.coverImage.url} alt={update.title} width={400} height={350}/>
          <div className="py-3">
            <div className='flex justify-between items-center'>
            <p className="tracking-widest text-xs title-font font-medium text-gray-600 bg-[#CC6400]/20 mb-1 border p-0.5 border-gray-400 w-fit">{formattedText(update.category)}</p>
            </div>
            <h1 className="title-font text-lg font-medium text-gray-900">{update.title}</h1>
            <p className="leading-relaxed text-zinc-800">{!update?.summary || update?.summary.length < 60 ? truncatedText(update.content, 80) : truncatedText(update.summary, 80)}</p>
            <Link href={`/updates/update/${update?.slug}`} className="text-sm font-semibold text-blue-500 flex flex-row gap-4 items-center">Read more <Image src={assets.arrow} alt='Arrow'/>
            </Link>
          </div>
        </div>
      </div>
      )})}
    </div>
  </div>
</section>
    </>
    )
}

export default UpdateCard;