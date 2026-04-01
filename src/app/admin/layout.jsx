import Sidebar from "@/components/admin-components/Sidebar";
import { assets } from "@/Assets/assets"
import Image from 'next/image';
import { ToastContainer } from 'react-toastify';
import { auth } from "@/auth";
import { ImCross } from "react-icons/im";
import { redirect } from "next/navigation";


export default async function AdminLayout( { children }) {
  
  const session = await auth();
  const { user } = session;
  
  return <>
    <div className='flex'>
      <Sidebar />
      <div className='flex flex-col w-full'>
        <div className='h-screen overflow-y-auto scrollbar-hide'>
        <ToastContainer
          position="top-right"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"/>
        {children}
        </div>
      </div>
    </div>
  </>
}