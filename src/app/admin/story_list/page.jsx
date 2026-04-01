'use client';
import StoryTable from "@/components/admin-components/StoryTable";
import axios from "axios";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";


export default function AdminStoryListPage() {
  const [loading, setLoading] = useState(false);
  const [stories, setStories] = useState([]);
  const [error, setError] = useState(null);
  
  const fetchStories = async () => {
      setLoading(true);
    try {
      const res = await axios("/api/stories");
      setStories(res.data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
    const deleteStory = async (slug) => {
      if(!confirm("Are you sure to delete this story? It can't be undone!")) return;
      
    const res = await axios.delete(`/api/stories/story/${slug}`);
    
    if(res.data.success) {
      toast.success("Story deleted");
      fetchStories();
      return;
    } else {
      return toast.error("Delete failed");
    }
  };
  
  useEffect(() => {
    fetchStories();
  }, []);
  
  if(loading) return <p className='text-black text-center mx-auto pt-48'>Loading ...</p>
  if(error) return <p className='text-black text-center mx-auto pt-40'>{error}</p>
  
  return <>
    <div className='flex-1 pt-4 px-2'>
      <h1 className='font-blold text-center text-xl'>All Stories</h1>
      <div className='relative h-[80vh] max-w-full overflow-x-auto border border-gray-500 scrollbar-hide'>
        <table className='w-full text-sm text-gray-500'>
          <thead className='text-sm text-gray-500 text-left uppercase bg-gray-50'>
            <tr>
              <th scope='col' className='hidden sm:block px-3 py-2'>Author Name</th>
              <th scope='col' className='px-3 py-2'>Title</th>
              <th scope='col' className='px-3 py-2'>Date</th>
              <th scope='col' className='px-3 py-2'>Status</th>
              <th scope='col' className='px-3 py-2'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {stories?.map((item, idx) => {
            return <StoryTable key={idx} title={item.title} authorName={item.authorName} authorImage={item.authorImage} slug={item.slug} date={item.createdAt} loading={loading} error={error} deleteStory={deleteStory} status={item.status}/>
              })
            }
          </tbody>
        </table>
      </div>
    </div>
  </>
}