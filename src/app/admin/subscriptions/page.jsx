"use client";
import Subscribers from "@/components/admin-components/Subscribers";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function AdminSubsPage() {
  const [emails, setEmails] = useState([]);
  
  const fetchEmails = async () => {
    try {
    const res = await axios('/api/email');
    setEmails(res.data.data);
    } catch (err) {
      console.log(err.message);
    }
  };
  
  useEffect(() => {
    fetchEmails();
  }, []);
  
  const deleteEmail = async (id) => {
    try {
      const res = await axios.delete("/api/email", {
        params: {id}
      });
      toast.success(res.data.message);
      await fetchEmails();
    } catch (err) {
      const error = err.data.error;
      toast.error(error);
    }
  } 
  return <>
    <div>
      <table className='w-full text-sm text-gray-500'>
          <thead className='text-sm text-gray-500 text-left uppercase bg-gray-50'>
            <tr>
              <th scope='col' className='px-3 py-2 text-center'>Emails</th>
              <th scope='col' className='px-3 py-2 hidden sm:block text-center'>Date</th>
              <th scope='col' className='px-3 py-2 text-center'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {emails?.map((item, idx) => {
            return <Subscribers key={idx} id={item._id} email={item.email} date={item.date} deleteEmail={deleteEmail}/>
              })
            }
          </tbody>
        </table>
    </div>
  </>
}