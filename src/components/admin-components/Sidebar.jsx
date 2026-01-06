//AdminSidebar
import { assets } from "@/Assets/assets";
import Image from "next/image";
import Link from "next/link";

export default function Sidebar() {
  return <>
    <div className='flex flex-col bg-slate-600'>
      <div className='w-48 h-[100vh] relative py-2'>
        <div className='w-[100%] sm:w-[80%] absolute right-0'>
        <Link href='/admin/add_product' className='flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000]'>
          <Image src={assets.add_icon} alt='' width={28}/>
          <p>Add Blog</p>
        </Link>
        <Link href='/admin/blog_list' className='mt-5 flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000]'>
          <Image src={assets.blog_icon} alt='' width={28}/>
          <p>Blog List</p>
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