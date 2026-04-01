'use client';
import { useState } from 'react';
import Image from "next/image";
import { assets } from "@/Assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

export default function AdminProductPage() {
  
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    title: "",
    content: "",
    category: "",
  });
  
  const STORY_CATEGORIES = [
    "Camp",
    "Culture",
    "Resilience",
    "Education",
    "Faith",
    "Community",
    "Friendship",
    "Survival",
    "History",
    "Motivational",
    "Migration",
    "Childhood",
    "Women",
    "Leadership",
    "Tradition",
    "Conflict",
    "Dreams",
    "Health",
    "Personal",
    "Crisis",
    "Other",
      ];
  
  
  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((data=>({...data, [name]:value})));
  };
  
  const toSlug = (text) => {
    return text.toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/[\s-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  } 
  
  const slug = toSlug(data.title)+"-"+toSlug(data.category);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('content', data.content);
    formData.append('category', data.category);
    formData.append('authorImage', data.authorImage);
    formData.append('image', image);
    formData.append('slug', slug);
    
    try {
      setLoading(true);
    if(!image) {
     return toast.error("Please upload story image");
    };
    const response = await axios.post('/api/stories', formData);
    if(response.data.success) {
      setData({
    title: "",
    content: "",
    category: "",
    authorImage: "/author_img.png",
  });
  setImage(false);
    return toast.success("Story added successfully");
    } else {
      return toast.error("Failed to save story");
    }
    } catch (e) {
    return toast.error(e.message);
    } finally {
      setLoading(false);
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
        <p className='text-xl mt-4'>Story title</p>
        <input name='title' onChange={handleChange} value={data.title} className='w-full mt-4 px-4 py-2 border' type='text' placeholder='Story title'/>
        <p className='text-xl mt-4'>Full Story</p>
        <textarea name='content' onChange={handleChange} value={data.content} className='w-full mt-4 px-4 py-2 border' type='text' placeholder='Write your story' rows='6'></textarea>
        
        <div className='flex flex-col sm:flex-row  sm:justify-center sm:items-center gap-4 sm:gap-8'>
        <div>
        <p className='text-xl mt-4'>Story categories</p>
        <select name='category' onChange={handleChange} value={data.category} className='w-48 mt-4 px-4 py-2 border text-gray-500'>
          <option value=''>Select category</option>
          {
          STORY_CATEGORIES.map((category, idx) => {
            return <option key={idx} value={category}>{category.replace(/_/g, " ")}</option>
          })}
        </select>
        </div>
        </div>
        <br/>
        <button type='submit' className='mt-8 w-40 h-10 bg-black text-white'>{loading? "Adding..." : "ADD"}</button>
      </form>
    </div>
  </>
}