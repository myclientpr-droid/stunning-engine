import Image from "next/image";
import { assets } from "@/Assets/assets";
import Link from 'next/link';
import FormatedText from '@/components/shared/FormatedText';

const BlogItems = ({image, title, category, description, slug}) => {
  
  const truncate = (text, limit = 30) => {
    return text.length > limit ? text.slice(0, limit)+"..." : text;
  }
  
  return (
     <div 
    className='max-w-[350px] bg-white border border-black hover:shadow-[-7px_7px_0px_#000] cursor-pinter'>
       <Link href={`/blogs/${slug}`}>
      <Image src={image} alt={image} width={400} height={400}/>
       </Link>
      <p className='ml-5 mt-5 px-1 inline-block bg-black text-white text-sm'>{category}</p>
      <div className="p-5 ">
        <h5 className='mb-2 text-xl font-medium tracking-tight text-gray-900'>{truncate(title, 100)}</h5>
        <div className='mb-3'><FormatedText text={truncate(description, 150)}/></div>
        <Link href={`/blogs/${slug}`} className='inline-flex items-center py-2 font-semibold text-center gap-2'>
          Read more <Image src={assets.arrow} alt={assets.arrow} width={12} height={12}/>
        </Link>
      </div>
      </div>
    )
}

export default BlogItems;