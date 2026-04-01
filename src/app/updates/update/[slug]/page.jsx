// /updates/update/[slug]/page.jsx
import Image from 'next/image';
import { assets } from "@/Assets/assets";
import Link from 'next/link';
import { Calendar, Clock, User, Mail, Phone, MapPin, Users, Tag, ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import FormatedText from '@/components/shared/FormatedText';
import { IoArrowBackSharp } from "react-icons/io5";

const textFormat = (text) => {
  return text.split(/[-_]/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
};

export default async function UpdatePage({ params }) {
  const { slug } = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/updates/update/${slug}`,
    { next: { revalidate: 60 } }
  );

  if (!res.ok) return notFound();

  const { update } = await res.json();
  
  const formattedDate = new Date(update.createdAt).toLocaleDateString('en-US', {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
  
  const readingTime = (text) => {
  const words = text.trim().split(/\s+/).length
  const minutes = Math.ceil(words / 200)
  return `${minutes} min read`
}

  return (
    <div className='min-h-screen'>
      {/* Back button - repositioned */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link 
          href='/updates' 
          className='inline-flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors group'
        >
          <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Updates
        </Link>
      </div>

      {/* Hero Section - Simplified */}
      <div className='bg-gradient-to-b from-gray-50 to-white border-b border-gray-100'>
        <div className='max-w-5xl mx-auto px-4 py-2'>
          {/* Categories moved here for better visibility */}
          <div className='flex flex-wrap gap-2'>
            {update?.category && (
              <span className='bg-purple-50 text-purple-700 text-sm font-medium px-4 py-1.5 rounded-full border border-purple-100'>
                {textFormat(update.category)}
              </span>
            )}
          </div>

          <h1 className='text-3xl text-center md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight max-w-4xl'>
            {update?.title}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
            {/* Cover Image */}
            <div className='w-full rounded-2xl overflow-hidden shadow-xl mb-8'>
              <Image
                className='w-full h-auto object-cover'
                src={update?.coverImage.url || assets.placeholder}
                width={1280}
                height={720}
                alt={update?.coverImage.caption}
                priority
              />
            </div>
            
            {/* author Info Card */}
              <div className='bg-white mb-4'>
                <div className='flex items-center gap-4'>
                  <Image 
                    src={update.author.avatar || assets.avatarPlaceholder} 
                    alt={update?.author.name || "Author"} 
                    width={45} 
                    height={45}
                    className='rounded-full object-cover border-2 border-gray-100'
                  />
                  <div>
                    <p className='font-semibold text-gray-900'>{update.author.name}</p>
                    <span className='flex flex-row gap-6'>
                    <p className='text-sm text-gray-500 flex flex-row gap-2 items-center'><Calendar size={18}/>{formattedDate}</p>
                    <p className='text-sm text-gray-500 flex flex-row gap-2 items-center'><Clock size={18}/>{readingTime(update?.content)}</p>
                    </span>
                  </div>
                </div>
              </div>

            {/* Description Section */}
            <div className='prose prose-lg max-w-none'>
              <div className='text-gray-700 leading-relaxed'>
                <FormatedText text={update?.content} />
              </div>
            </div>
            
            <div className='prose prose-lg max-w-none bg-zinc-50 p-3'>
              <h2 className='text-2xl font-semibold text-gray-900'>Summary</h2>
              <div className='text-gray-700 leading-relaxed'>
                <FormatedText text={update?.summary} />
              </div>
            </div>
      </div>
    </div>
  );
}