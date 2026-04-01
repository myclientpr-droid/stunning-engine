import React from "react";
import { assets } from "@/Assets/assets";
import Image from "next/image";
import Link from "next/link";
import FormatedText from '@/components/shared/FormatedText';
import { IoArrowBackSharp } from "react-icons/io5";
import { Calendar, Clock, User, Mail, Phone, MapPin, Users, Tag, ArrowLeft } from 'lucide-react';

const StoryPage = async ({params}) => {
  const {slug} = await params;
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/stories/story/${slug}`, {
    cache: "no-store",
  });
  if(!res.ok) return <div>Story not found</div>
  const { story } = await res.json();
  const formattedDate = (date) => new Date(date).toLocaleString('en-US', {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  const textFormat = text => text.split(/[-_\s]/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  
  const readingTime = (text) => {
    const words = text?.trim()?.split(/\s+/).length;
    const minutes = Math.ceil(words/ 200);
    return `${minutes} min read`;
  }
  
  return (
    <>
    <div className='bg-gray-300 px-5 md:px-2 lg:px-29'>
      <div className='text-center pb-24 pt-8'>
        <h1 className='text-2xl sm:text-5xl font-semibold max-w-[700px]'>{story?.title}</h1>
        <Image src={story?.authorImage} alt="" width={60} height={60} 
        className='mx-auto mt-6 border border-white rounded-full'/>
        <p className='mt-1 pb-2 text-lg max-w-[740px] mx-auto'>{story.authorName}</p>
      </div>
    </div>
    <div className='mx-5 max-w-[800px] md:mx-auto mt-[-100px] b-10'>
        <Image className='border-4 border-blue-50' src={story?.image} width={1280} height={720} alt=""/>
        <div className='px-4 py-3 bg-blue-50 flex flex-row-reverse justify-between items-center'>
          <span className='flex flex-row justify-center items-center gap-8'>
        <p className='text-sm font-medium flex flex-row justify-center items-center gap-2'><Calendar size={16}/>{formattedDate(story.createdAt)}</p>
        <p className='flex flex-row justify-center items-center gap-2'><Clock size={18}/> {readingTime(story?.content)}</p>
        </span>
        <p className='text-sm font-medium bg-orange-500/50 rounded-full px-3 py-1'>{textFormat(story.category)}</p>
        </div>
      <div className='py-8 bg-gray-50 px-3 rounded-b-md'>
        <FormatedText text={story?.content}/>
      </div>
      <span className='my-6'>
        <Link href='/stories' className='flex flex-row justify-start items-center gap-5 bg-blue-500 rounded-full w-fit my-5 py-1 px-2 font-semibold text-md text-white'><IoArrowBackSharp size={20}/> Back to Stories</Link>
      </span>
    </div>
    </>
    )
};

export default StoryPage;