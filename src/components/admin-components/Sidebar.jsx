//AdminSidebar
import { assets } from "@/Assets/assets";
import Image from "next/image";
import Link from "next/link";
import { MdEmojiEvents } from "react-icons/md";
import { RiCalendarScheduleFill } from "react-icons/ri";
import { LuFileStack } from "react-icons/lu";
import { FaListOl } from "react-icons/fa6";
import { FaPenFancy } from "react-icons/fa";

export default function Sidebar() {
  return <>
    <div className='flex flex-col bg-slate-600'>
      <div className='w-48 h-[100vh] relative py-2'>
        <div className='w-[100%] sm:w-[80%] absolute right-0'>
        <Link href='/stories/story/write' className='flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000]'>
          <FaPenFancy size={20}/>
          <p>Write Story</p>
        </Link>
        <Link href='/admin/story_list' className='mt-5 flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000]'>
          <LuFileStack size={20}/>
          <p>Story List</p>
        </Link>
        <Link href='/updates/update/create' className='mt-5 flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000]'>
          <RiCalendarScheduleFill size={20}/>
          <p>Create Update</p>
        </Link>
        <Link href='/admin/update_list' className='mt-5 flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000]'>
          <FaListOl size={20}/>
          <p>Update List</p>
        </Link>
        <Link href='/admin/subscriptions' className='mt-5 flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000]'>
          <Image src={assets.email_icon} alt='' width={28}/>
          <p>Subscriptions</p>
        </Link>
        </div>
      </div>
    </div>
  </>
}