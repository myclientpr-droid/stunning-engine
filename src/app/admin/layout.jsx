import Sidebar from "@/components/admin-components/Sidebar";
import { assets } from "@/Assets/assets"
import Image from 'next/image';
import { ToastContainer } from 'react-toastify';


export default function AdminLayout( { children }) {
  return <>
    <div className='flex'>
      <Sidebar />
      <div className='flex flex-col w-full'>
        <div className='flex items-center justify-between w-full py-3 max-h-[60px] px-12 border-b border-black'>
          <h3 className='font-medium'>Admin Panel</h3>
          <Image src={assets.profile_icon} width={37} alt={assets.profile_icon} />
        </div>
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