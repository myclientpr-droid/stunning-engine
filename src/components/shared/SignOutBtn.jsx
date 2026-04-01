"use client"
import { signOut } from "next-auth/react";

export const SignOutBtn = () => {
  return <div className='flex items-center'>
    <button onClick={()=> signOut({callbackUrl: "/"})} className='bg-blue-500/60 rounded-md py-1 px-2'>Sign Out</button>
  </div>
}