'use client';
import { useState } from "react"
import Image from "next/image";
import axios from "axios";
import { assets } from "@/Assets/assets";
import { toast } from "react-toastify";

export default function CreateUpdatePage() {

  const categories = [
    "Politics",
    "Education",
    "Community",
    "Culture",
    "Technology",
    "Economy",
    "Environment",
    "Health",
    "Religion",
    "Human Rights",
    "Youth",
    "International",
    "Opinion",
    "Other"
  ];
  
  const defaultData = {
      title: "",
      content: "",
      summary: "",
      category: "",
      tags: "",
      relatedLinks: "",
    }

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(defaultData);
  
  const handleChange = (e) => {
    const [mainKey, subKey] = e.target.name.split(".");
    if(subKey) {
      setData({...data, [mainKey]: { ...data[mainKey], [subKey]: e.target.value}});
    } else {
      setData({...data, [mainKey]: e.target.value});
    }
  }

  const toSlug = (text) => {
    return text.toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/[\s-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  }

  const slug = toSlug(data.title) + "-" + toSlug(data.category);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if(!image) {
      toast.error("Please upload update cover image");
      return;
    }
    if(!data.title || !data.summary || !data.category) {
      toast.error("Please fill all the required fields");
      return;
    }
    
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("slug", slug);
      formData.append("content", data.content);
      formData.append("summary", data.summary);
      formData.append("category", data.category);
      formData.append("tags", data.tags);
      formData.append("relatedLinks", data.relatedLinks);
      formData.append("image", image);
      
      const response = await axios.post("/api/updates", formData);
      if(response.data.success) {
        setData(defaultData);
        setImage(false);
        return toast.success("Update created successfully");
      } else {
        return toast.error("Failed to save update");
      }
    } catch (err) {
      console.log(err);
      return toast.error(err.response.data.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className='px-5 py-8 min-h-screen w-full'>
        <form onSubmit={handleSubmit} className='max-w-3xl flex flex-col gap-4 px-8 py-8 mt-5 rounded-xl bg-white shadow-lg mx-auto border border-gray-100'>
          {/* Header */}
          <div className="mb-2">
            <h1 className='text-3xl font-bold text-gray-900 text-center mb-2'>Create Your Update</h1>
            <p className='text-gray-600 text-center text-sm'>Fill in the details below to publish your updates</p>
          </div>
          
          {/* Image Upload Section */}
          <div className="space-y-2">
            <label className='block text-sm font-semibold text-gray-700'>Update Cover Image <span className="text-red-500">*</span></label>
            <p className="text-xs text-gray-500 mb-2">Recommended: 16:9 ratio, 1200×675 pixels</p>
            <label htmlFor='image' className="cursor-pointer block w-full">
              <div className="relative w-full max-w-md h-48 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors flex flex-col items-center justify-center bg-gray-50">
                {!image ? (
                  <>
                    <Image src={assets.upload_area} alt='Upload cover image' width={60} height={60} className="opacity-60"/>
                    <p className="mt-2 text-sm text-gray-500">Click to upload image</p>
                    <p className="text-xs text-gray-400">PNG, JPG, or WebP (Max 5MB)</p>
                  </>
                ) : (
                  <div className="relative w-full h-full">
                    <Image 
                      src={URL.createObjectURL(image)} 
                      alt='Update cover preview' 
                      fill
                      className="object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center rounded-lg opacity-0 hover:opacity-100 transition-opacity">
                      <p className="text-white font-medium">Change image</p>
                    </div>
                  </div>
                )}
              </div>
            </label>
            <input type='file' id='image' onChange={(e)=> setImage(e.target.files[0])} hidden accept="image/*"/>
          </div>
          
          {/* Update Basic Info */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className='block text-sm font-semibold text-gray-700'>Title <span className="text-red-500">*</span></label>
              <input 
                type='text' 
                name="title" 
                onChange={handleChange} 
                value={data.title} 
                placeholder='Enter update title'
                className='w-full py-2 px-4 outline-none border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all'
              />
            </div>
            
            <div className="space-y-2">
              <label className='block text-sm font-semibold text-gray-700'>Content <span className="text-red-500">*</span></label>
              <textarea 
                name="content" 
                onChange={handleChange} 
                value={data.content} 
                placeholder='Write your full content...'
                className='w-full py-2 px-4 outline-none border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all resize-y min-h-[100px]'
                rows={6}
              />
            </div>
            
            <div className="space-y-2">
              <label className='block text-sm font-semibold text-gray-700'>Summary <span className="text-red-500">*</span></label>
              <textarea 
                name="summary" 
                onChange={handleChange} 
                value={data.summary} 
                placeholder='Summarize you content...'
                className='w-full py-2 px-4 outline-none border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all resize-y min-h-[100px]'
                rows={2}
              />
            </div>
            
            <div className="space-y-2">
              <label className='block text-sm font-semibold text-gray-700'>Tags <span className="text-red-500">(optional)</span></label>
              <input 
                type='text' 
                name="tags" 
                onChange={handleChange} 
                value={data.tags} 
                placeholder='Add tags separating a comma (,) after each tag'
                className='w-full py-2 px-4 outline-none border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all'
              />
            </div>
            
            <div className="space-y-2">
              <label className='block text-sm font-semibold text-gray-700'>Related Links <span className="text-red-500">(optional)</span></label>
              <input 
                type='text' 
                name="relatedLinks" 
                onChange={handleChange} 
                value={data.relatedLinks} 
                placeholder='Add link which related to the post'
                className='w-full py-2 px-4 outline-none border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all'
              />
            </div>
          </div>
          
          {/* Update Category */}
            <div className="space-y-2">
              <label className='block text-sm font-semibold text-gray-700'>Category <span className="text-red-500">*</span></label>
              <select 
                name="category" 
                onChange={handleChange} 
                value={data.category}
                className='w-full py-2 px-4 outline-none border border-gray-300 rounded-lg bg-white text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all appearance-none'
              >
                <option value='' className="text-gray-400">Select category</option>
                {categories.map((category, idx) => (
                  <option value={category} key={idx} className="py-2">{category}</option>
                ))}
              </select>
            </div>
          
          {/* Submit Button */}
          <div className="pt-4">
            <button 
              type="submit" 
              disabled={loading}
              className='w-full md:w-auto px-8 h-12 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center'>
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating Update...
                </>
              ) : "Create Update"}
            </button>
            <p className="text-xs text-gray-500 mt-3">Fields marked with <span className="text-red-500">*</span> are required</p>
          </div>
        </form>
      </div>
    </>
  )
}