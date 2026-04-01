'use client';
import {assets } from "@/Assets/assets";
import Image from "next/image";
import { RiDeleteBin2Fill } from "react-icons/ri";
import Link from "next/link";

const StoryTable = ({authorImage, title, authorName, date, slug, deleteStory, status}) => {
  const storyDate = new Date(date).toDateString();
  const truncate = (text, limit = 20) => {
    return text.length > limit ? text.slice(0, limit) + "..." : text;
  }
  
  
  return (
    <tr className='bg-white border-b text-[#111]'>
      <th scope='row' className='items-center gap-3 hidden sm:flex px-3 py-2 font-medium text-gray-900 whitespace-nowrap'>
        <Image src={authorImage?authorImage:assets.profile_icon} alt='' width={30} height={30}/>
        <p>{authorName?authorName:"No author"}</p>
      </th>
      <td className='px-3 py-2 whitespace-nowrap'>
        <Link href={`/stories/story/${slug}`}>{title ? truncate(title, 20) : "no title"}</Link>
      </td>
      <td className='px-3 py-2'>
        {storyDate.replace(/\s+/g, "-")}
      </td>
      <td className='px-3 py-2'>
        {status}
      </td>
      <td className='px-3 py-2 cursor-pointer'>
        <button onClick={()=>deleteStory(slug)}><RiDeleteBin2Fill size={16}/></button>
      </td>
    </tr>
    )
}

export default StoryTable;