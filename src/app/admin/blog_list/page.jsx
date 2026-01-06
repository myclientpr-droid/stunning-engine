'use client';
import BlogTable from "@/components/admin-components/BlogTable";
import axios from "axios";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";


export default function AdminBlogListPage() {
  const [loading, setLoading] = useState(false);
  const [blogs, setBlogs] = useState([]);
  const [error, setError] = useState(null);
  
  const fetchBlogs = async () => {
      setLoading(true);
    try {
      const res = await axios("/api/blogs");
      setBlogs(res.data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
    const deleteBlog = async (slug) => {
      if(!confirm("Are you sure to delete this blog? It can't be undone!")) return;
      
    const res = await axios.delete(`/api/blogs/${slug}`);
    
    if(res.data.success) {
      
      toast.success("Blog deleted");
      fetchBlogs();
      return;
    } else {
      return toast.error("Delete failed");
    }
  };
  
  useEffect(() => {
    fetchBlogs();
  }, []);
  
  if(loading) return <p className='text-black text-center mx-auto pt-48'>Loading ...</p>
  if(error) return <p className='text-black text-center mx-auto pt-40'>{error}</p>
  
  return <>
    <div className='flex-1 pt-4 px-2'>
      <h1 className='font-blold text-center text-xl'>All Blogs</h1>
      <div className='relative h-[80vh] max-w-full overflow-x-auto border border-gray-500 scrollbar-hide'>
        <table className='w-full text-sm text-gray-500'>
          <thead className='text-sm text-gray-500 text-left uppercase bg-gray-50'>
            <tr>
              <th scope='col' className='hidden sm:block px-3 py-2'>Author Name</th>
              <th scope='col' className='px-3 py-2'>Title</th>
              <th scope='col' className='px-3 py-2'>Date</th>
              <th scope='col' className='px-3 py-2'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs?.map((item, idx) => {
            return <BlogTable key={idx} title={item.title} author={item.author} authorImage={item.authorImage} slug={item.slug} date={item.createdAt} loading={loading} error={error} deleteBlog={deleteBlog}/>
              })
            }
          </tbody>
        </table>
      </div>
    </div>
  </>
}