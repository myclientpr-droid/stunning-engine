import { assets } from "@/Assets/assets";
import Image from "next/image"
const Footer = () => {
  return (
    <div className='h-fit flex justify-around items-center flex-col gap-2 sm:gap-0 py-3 sm:flex-row bg-black'>
      <Image src={assets.logo_light} alt={assets.logo_light} weight={30} className='w-32'/>
      <p className='text-sm text-white'>All right reserved. Copyright ©ryt </p>
      <div className='flex'>
        <Image src={assets.facebook_icon} alt={assets.facebook_icon} width={40} />
        <Image src={assets.twitter_icon} alt={assets.twitter_icon} width={40} />
        <Image src={assets.googleplus_icon} alt={assets.googleplus_icon} width={40} />
      </div>
    </div>
    )
}

export default Footer;