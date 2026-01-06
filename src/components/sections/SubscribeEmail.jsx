"use client";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function SubscribeEmail() {
    const [email, setEmail] = useState("");
  
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
    const formData = new FormData();
    formData.append("email", email);
    const res = await axios.post("/api/email", formData);
      toast.success(res.data.message);
      setEmail("");
      
      
    } catch (err) {
      const message = err?.res?.data?.error;
     toast.error(message);
    }
  }
 
  
  return (
    <div>
      <div className="text-center my-8">
        <form onSubmit={submitHandler} className='flex justify-between max-w-[500px] scale-75 sm:scasle-100 mx-auto mt-10 border border-black shadow-[-7px_6px_2px_#000]'>
          <input name="email" type='email' placeholder="Enter you email"  className='pl-4 outline-none' required onChange={(e)=>setEmail(e.target.value)} value={email}/>
          <button type="submit" className='border-l border-black py-4 px-3 sm:px-8 active:bg-gray-600 active:text-white'>Subscribe</button>
        </form>
      </div>
    </div>
    )
}