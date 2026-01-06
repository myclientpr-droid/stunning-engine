'use client';
import {assets } from "@/Assets/assets";
import Image from "next/image";

const BlogTable = ({authorImage, title, author, date, slug, deleteBlog}) => {
  console.log("Slug received:", slug); // 🔍 Check this
  const blogDate = new Date(date).toDateString();
  
  const truncate = (text, limit = 20) => {
    return text.length > limit ? text.slice(0, limit) + "..." : text;
  }
  
  
  return (
    <tr className='bg-white border-b'>
      <th scope='row' className='items-center gap-3 hidden sm:flex px-3 py-2 font-medium text-gray-900 whitespace-nowrap'>
        <Image src={authorImage?authorImage:assets.profile_icon} alt='' width={30} height={30}/>
        <p>{author?author:"No author"}</p>
      </th>
      <td className='px-3 py-2 whitespace-nowrap'>
        {title ? truncate(title, 20) : "no title"}
      </td>
      <td className='px-3 py-2'>
        {blogDate.replace(/\s+/g, "-")}
      </td>
      <td className='px-3 py-2 cursor-pointer'>
        <button onClick={()=>deleteBlog(slug)}>x</button>
      </td>
    </tr>
    )
}

export default BlogTable;