import { Outfit } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layouts/Footer";
import { ToastContainer } from 'react-toastify';
import Header from "@/components/layouts/Header";

const outfit = Outfit({
  subsets: ["latin"], weight:["400", "500", "600", "700"]
});


export const metadata = {
  title: "Rohingya Youth Writers",
description: "A community-driven platform highlighting the creativity, culture, and voices of Rohingya youth through stories, articles, and camp updates—empowering expression, learning, and connection."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${outfit.className}`}>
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
        <Header/>
        <div className='mt-[3.8rem]'>
        {children}
        </div>
        <Footer/>
      </body>
    </html>
  );
}
