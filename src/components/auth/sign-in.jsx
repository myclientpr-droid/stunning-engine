"use client";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import { FaPenNib, FaBookOpen } from "react-icons/fa";

const SignIn = () => {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  
  const handleSignIn = async () => {
    await signIn("google", {
      callbackUrl,
      redirect: true,
      authorizationParams: {
        display: "touch",
        prompt: "select_account",
        access_type: "offline",
        response_type: "code"
      }
    });
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br pt-12 from-amber-50 to-rose-50 flex flex-col items-center justify-center p-4 rounded-md">
      {/* Decorative elements */}
      <div className="absolute top:10 sm:top-16 left-10 opacity-10">
        <FaBookOpen className="w-12 h:12 sm:w-24 sm:h-24 text-amber-600" />
      </div>
      <div className="absolute bottom-10 right-10 opacity-10">
        <FaPenNib className="w-24 h-24 text-rose-600" />
      </div>
      
      {/* Main card */}
      <div className="relative max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-amber-100">
        {/* Header with cultural pattern */}
        <div className="relative h-32 bg-gradient-to-r from-amber-500 to-rose-500 overflow-hidden">
          {/* Pattern overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzNGMtOC44MzcgMC0xNi03LjE2My0xNi0xNnM3LjE2My0xNiAxNi0xNiAxNiA3LjE2MyAxNiAxNi03LjE2MyAxNi0xNiAxNnoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjEiLz48L2c+PC9zdmc+')] opacity-20"></div>
          
          {/* Title */}
          <div className="relative h-full flex flex-col items-center justify-center text-white">
            <FaPenNib className="w-10 h-10 mb-2" />
            <h1 className="text-2xl font-bold tracking-wide">Rohingya Youth Writers</h1>
            <p className="text-sm opacity-90 mt-1">Share Your Story • Find Your Voice</p>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome Back</h2>
            <p className="text-gray-600">
              Join our community of writers and storytellers. Your voice matters.
            </p>
          </div>
          
          {/* Quote */}
          <div className="mb-8 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
            <p className="text-gray-700 italic text-sm">
              "Every story is a journey. Every voice is a bridge. Together, we write our future."
            </p>
          </div>
          
          {/* Sign-in button */}
          <div className="space-y-4">
            <button
              onClick={handleSignIn}
              className="w-full group relative flex items-center justify-center gap-3 px-6 py-4 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-all duration-300 hover:shadow-lg hover:border-amber-400 active:scale-[0.98]"
            >
              <div className="absolute left-4 flex items-center">
                <FcGoogle className="w-6 h-6" />
              </div>
              <span className="text-gray-700 font-medium text-lg">
                Continue with Google
              </span>
            </button>
            
            <div className="relative flex items-center justify-center my-6">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="flex-shrink mx-4 text-gray-500 text-sm">or</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>
            
            <button
              onClick={handleSignIn}
              className="w-full group relative flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-xl hover:from-amber-600 hover:to-rose-600 transition-all duration-300 hover:shadow-lg active:scale-[0.98] shadow-md hover:shadow-amber-200"
            >
              <span className="text-white font-semibold text-lg">
                Sign In to Your Account
              </span>
              <svg 
                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
          
          {/* Footer note */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-center text-gray-500 text-sm">
              By signing in, you agree to our{" "}
              <a href="#" className="text-amber-600 hover:text-amber-700 font-medium">Community Guidelines</a>
              {" "}and{" "}
              <a href="#" className="text-amber-600 hover:text-amber-700 font-medium">Privacy Policy</a>
            </p>
            <p className="text-center text-gray-400 text-xs mt-2">
              Empowering Rohingya youth through storytelling since 2023
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;