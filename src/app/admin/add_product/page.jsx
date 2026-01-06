'use client';
import { useState } from 'react';
import Image from "next/image";
import { assets } from "@/Assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

export default function AdminProductPage() {
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    title: "",
    description: "",
    category: "",
    author: "Ismail",
    authorImage: "/author_img.png",
  });
  
  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((data=>({...data, [name]:value})));
  };
  
  const toSlug = (text) => {
    return text.toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/[\s+]/g, "-")
    .replace(/[-+]/g, "-")
    .replace(/^-|-$/g, "");
  } 
  
  const slug = toSlug(data.title)+"-"+toSlug(data.category);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('category', data.category);
    formData.append('author', data.author);
    formData.append('authorImage', data.authorImage);
    formData.append('image', image);
    formData.append('slug', slug);
    
    try {
    if(!image) {
     return toast.error("Please upload blog image");
    };
    const response = await axios.post('/api/blogs', formData);
    if(response.data.success) {
      setData({
    title: "",
    description: "",
    category: "",
    author: "Ismail",
    authorImage: "/author_img.png",
  });
  setImage(false);
    return toast.success("Blog added successfully");
    } else {
      return toast.error("Failed to save blog");
    }
    } catch (e) {
    return toast.error(e.message);
    }
  }
  
  return <>
    <div>
      <form onSubmit={handleSubmit} className='pt-5 px-5 pb-4 sm:pt-12 sm:pl-16'>
        <p className='text-xl'>Upload Thumbnail</p>
        <label htmlFor='image'>
        <Image src={!image?assets.upload_area:URL.createObjectURL(image)} alt={assets.upload_area} width={140} height={40}/>
        </label>
        <input onChange={(e)=>setImage(e.target.files[0])} type='file' id='image' hidden required />
        <p className='text-xl mt-4'>Blog title</p>
        <input name='title' onChange={handleChange} value={data.title} className='w-full mt-4 px-4 py-2 border' type='text' placeholder='Blog title'/>
        <p className='text-xl mt-4'>Blog Description</p>
        <textarea name='description' onChange={handleChange} value={data.description} className='w-full mt-4 px-4 py-2 border' type='text' placeholder='Write content' rows='6'></textarea>
        <p className='text-xl mt-4'>Blog category</p>
        <select name='category' onChange={handleChange} value={data.category} className='w-48 mt-4 px-4 py-2 border text-gray-500'>
          <option value=''>Select category</option>
          <option value='Startup'>Startup</option>
          <option value='Technology'>Technology</option>
          <option value='Lifestyle'>Lifestyle</option>
        </select>
        <br/>
        <button type='submit' className='mt-8 w-40 h-10 bg-black text-white'>ADD</button>
      </form>
    </div>
  </>
}