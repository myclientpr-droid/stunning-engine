"use client"
import BlogItems from "./BlogItems";
import { useState, useEffect } from "react";
import axios from "axios";

const BlogList = () => {
  const [ menu, setMenu ] = useState("All");
  const [blogs, setBlogs] = useState(null);
  const [error, setError] = useState(null);
  
  const fetchBlogs = async () => {
    try {
    const response = await axios("api/blogs"); 
    const data = response.data;
    setBlogs(data.data);
    } catch (err) {
      setError(err.message);
    }
  };
  
  useEffect(() => {
    fetchBlogs();
  }, []);
  
  return (
    <div>
    <div className='flex justify-center gap-6 my-10'>
      <button onClick={()=>setMenu("All")} className={menu === 'All' ? 'bg-black text-white px-4 rounded-sm': ''}>All</button>
      <button onClick={()=>setMenu("Technology")} className={menu === 'Technology' ? 'bg-black text-white px-4 rounded-sm': ''}>Technology</button>
      <button onClick={()=>setMenu("Startup")} className={menu === 'Startup' ? 'bg-black text-white px-4 rounded-sm': ''}>Startup</button>
      <button onClick={()=>setMenu("Lifestyle")} className={menu === 'Lifestyle' ? 'bg-black text-white px-4 rounded-sm': ''}>Lifestyle</button>
    </div>
     <div className='flex flex-wrap justify-around gap-1 gap-y-10 m-16 xl:mx-24'>
      {blogs?.filter((item)=> menu === "All" ? true : item.category === menu).map((item, index) => {
        return <BlogItems key={index} slug={item.slug} image={item.image} description={item.description} title={item.title} category={item.category}/>
      })}
    </div>
    </div>
    )
}

export default BlogList;