import BlogList from "@/components/sections/BlogList";
import SubscribeEmail from "@/components/sections/SubscribeEmail"

const HomePage = () => {
  return (
    <div>
      <div className='mx-auto text-center pt-4'>
      <h1 className="text-3xl sm:text-5xl font-medium" >Latest Blogs</h1>
        <p className="py-4 px-5 sm:px-14 mx-w-[700px] m-auto text-base sm:text-md leading-relax text-left">
          Discover thoughtful writing, fresh perspectives, and meaningful ideas crafted to inform, inspire, and connect readers through every post.
        </p>
      </div>
      <BlogList/>
      <SubscribeEmail />
    </div>
    )
}

export default HomePage;