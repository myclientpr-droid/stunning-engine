import Image from "next/image";
import { assets } from "@/Assets/assets";
import Link from 'next/link';
import FormatedText from '@/components/shared/FormatedText';

const StoryItems = ({image, title, category, content, slug, authorName, createdAt, authorImage}) => {
  
  const truncate = (text, limit = 30) => {
    return text.length > limit ? text.slice(0, limit)+"..." : text;
  }
  const capitalizedText = (text) => {
    return text.split(/[_-]/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  } 
  const formattedDate = new Date(createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  })
  return (
     <div 
    className='max-w-[350px] bg-white border border-black hover:shadow-[-7px_7px_0px_#000] cursor-pinter'>
       <Link href={`/stories/story/${slug}`}>
      <Image src={image} alt={image} width={400} height={400}/>
       </Link>
       <div className='flex justify-between items-center p-2'>
      <p className='px-1 inline-block bg-black text-white text-sm'>{capitalizedText(category)}</p>
      </div>
      <div className="px-2 pb-2">
        <h5 className='text-xl font-medium tracking-tight text-gray-900 overflow-x-hidden'>{truncate(title, 100)}</h5>
        <div className='overflow-x-hidden'><FormatedText text={truncate(content, 150)}/></div>
        <Link href={`/stories/story/${slug}`} className='inline-flex items-center py-2 font-semibold text-center gap-2 text-blue-500'>
          Read more <Image src={assets.arrow} alt={assets.arrow} width={12} height={12}/>
        </Link>
      <div  className='flex flex-row-reverse justify-end gap-2 items-center'>
        <div>
          <p className='text-sm font-semibold'>{authorName}</p>
          <p className='text-sm'>{formattedDate}</p>
        </div>
        <Image src={authorImage} alt={authorName || "author"} width={40} height={40}
        className='rounded-full'/>
      </div>
      </div>
      </div>
    )
}

export default StoryItems;