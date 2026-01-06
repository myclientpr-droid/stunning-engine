import React from "react";
import { assets } from "@/Assets/assets";
import Image from "next/image";
import Link from "next/link";
import FormatedText from '@/components/shared/FormatedText';


const BlogPage = async ({params}) => {
  const {slug} = await params;
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/blogs/${slug}`, {
    cache: "no-store",
  });
  if(!res.ok) return <div>Blog not found</div>
  const { blog } = await res.json();
  
  return (
    <>
    <div className='bg-gray-200 py-5 px-5 md:px-2 lg:x-29'>
      <div className='text-center my-24'>
        <h1 className='text-2xl sm:text-5xl font-semibold max-w-[700px]'>{blog?.title}</h1>
        <Image src={blog?.authorImage} alt="" width={60} height={60} 
        className='mx-auto mt-6 border border-white rounded-full'/>
        <p className='mt-1 pb-2 text-lg max-w-[740px] mx-auto'>{blog.author}</p>
      </div>
    </div>
    <div className='mx-5 max-w-[800px] md:mx-auto mt-[-100px] b-10'>
        <Image className='border-4 border-white pb-5' src={blog?.image} width={1280} height={720} alt=""/>
      <div>
        <FormatedText text={blog?.description}/>
      </div>
      <div className='my-24'>
        <p className='my-4 text-black font-semibold'>Share this article on social media</p>
        <div className='flex'>
        <Image src={assets.facebook_icon} alt='' width={50}/>
        <Image src={assets.twitter_icon} alt='' width={50}/>
        <Image src={assets.googleplus_icon} alt='' width={50}/>
        </div>
      </div>
    </div>
    </>
    )
};

// formated text

export default BlogPage;