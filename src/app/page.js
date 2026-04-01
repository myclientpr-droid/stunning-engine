import SubscribeEmail from "@/components/sections/SubscribeEmail";
import Link from "next/link";
import Image from "next/image";

const HomePage = () => {
  return (
      <div className='mx-auto text-center py-6 min-h-screen'>
      <h1 className="text-3xl sm:text-5xl font-medium" >Latest Stories</h1>
        <p className="pt-4 px-5 sm:px-14 mx-w-[700px] m-auto text-base sm:text-md leading-relax text-left">
          Discover thoughtful writing, fresh perspectives, and meaningful ideas crafted to inform, inspire, and connect readers through every post.
        </p>
      <SubscribeEmail />
      <div className="mx-auto w-full py-4 px-5 flex flex-col sm:flex-row gap-5 justify-center items-center">
        <Link href="/stories" className='border border-black scale-75 sm:scale-100 px-9 py-2 font-semibold shadow-[-5px_3px_0px_#000] w-2/3 sm:max-w-80'>Stories → Explore Stories</Link>
        <Link href="/updates" className='border border-black scale-75 sm:scale-100 px-9 py-2 font-semibold shadow-[-5px_3px_0px_#000] w-2/3 sm:max-w-80'>Latest → Updates</Link>
      </div>
      <Image src='/ryw-banner.png' alt="Rohingya Youth Writers" width={720} height={430} 
      className='w-auto h-auto p-3 mx-auto'/>
      </div>
    )
}

export default HomePage;
