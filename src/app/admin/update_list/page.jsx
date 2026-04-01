'use client';
import UpdateTable from "@/components/admin-components/UpdateTable";
import axios from "axios";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";


export default function () {
  const [loading, setLoading] = useState(false);
  const [updates, setUpdates] = useState([]);
  const [error, setError] = useState(null);
  
  const fetchUpdates = async () => {
      setLoading(true);
    try {
      const res = await axios("/api/updates");
      setUpdates(res.data.updates);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
    const deleteUpdate = async (slug) => {
      if(!confirm("Are you sure to delete this update? It can't be undone!")) return;
      
    const res = await axios.delete(`/api/updates/update/${slug}`);
    
    if(res.data.success) {
      toast.success("Update deleted");
      fetchUpdates();
      return;
    } else {
      return toast.error("Delete failed");
    }
  };
  
  useEffect(() => {
    fetchUpdates();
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
              <th scope='col' className='px-3 py-2'>Author</th>
              <th scope='col' className='px-3 py-2'>Title</th>
              <th scope='col' className='px-3 py-2'>Date</th>
              <th scope='col' className='px-3 py-2'>Status</th>
              <th scope='col' className='px-3 py-2'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {updates?.map((item, idx) => {
            return <UpdateTable key={idx} title={item.title} slug={item.slug} date={item.createdAt} loading={loading} error={error} deleteUpdate={deleteUpdate} author={item.author.name} published={item.status}/>
              })
            }
          </tbody>
        </table>
      </div>
    </div>
  </>
}