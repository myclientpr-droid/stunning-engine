'use client';
import {assets } from "@/Assets/assets";
import Image from "next/image";
import Link from "next/link";
import { RiDeleteBin2Fill } from "react-icons/ri";

const UpdateTable = ({title, date, slug, deleteUpdate, published, author}) => {
  const updateDate = new Date(date).toLocaleDateString();
  
  const truncate = (text, limit = 20) => {
    return text.length > limit ? text.slice(0, limit) + "..." : text;
  }
  const abbr = (text) => {
    if(!text) return;
    if(text === text.toUpperCase() && !text.includes(' ')) return text;
    
    return text.split(" ").map(word => word.charAt(0).toUpperCase()).join("");
  }
  
  return (
    <tr className='bg-white border-b text-[#111]'>
      <td className='px-3 py-2 whitespace-nowrap'>{abbr(author)}</td>
      <td className='px-3 py-2 whitespace-nowrap'>
        <Link href={`/updates/update/${slug}`}>{title ? truncate(title, 40) : "no title"}</Link>
      </td>
      <td className='px-3 py-2'>
        {updateDate}
      </td>
      <td className="px-3 py-2">{published}</td>
      <td className='px-3 py-2 cursor-pointer'>
        <button onClick={()=>deleteUpdate(slug)}><RiDeleteBin2Fill size={16}/></button>
      </td>
    </tr>
    )
}

export default UpdateTable;