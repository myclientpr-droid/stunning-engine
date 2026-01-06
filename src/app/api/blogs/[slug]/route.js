//blogs/[slug]/route.js
import { connectDB } from "@/lib/config/db";
import Blogs from "@/lib/models/BlogModel";
import { NextResponse } from "next/server";
import cloudinary from "@/lib/config/cloudinary";


export const GET = async (req, {params}) => {
  const { slug } = await params;
    await connectDB();
  try {
    const blog = await Blogs.findOne({slug});
    if(!blog) return NextResponse.json({success: false, error: "Blog not found!"}, {status: 404});
    return NextResponse.json({success: true, blog}, {status: 200});
  } catch (err) {
    return NextResponse.json({success: false, error: err.message}, {status: 500});
  }
};

export const DELETE = async (req, {params}) => {
  const { slug } = await params;
  await connectDB();
  try {
    const blog = await Blogs.findOne({slug});
    if(!blog) {
      return NextResponse.json({success: false, message: "Blog not found to delete"}, {status: 404});
    }
    
    if(blog.imagePublicId) {
      await cloudinary.uploader.destroy(blog.imagePublicId);
    }
    
    const deletedBlog = await Blogs.findOneAndDelete({slug});
    return NextResponse.json({success: true, message: "Blog deleted successfully"});
  } catch (err) {
    return NextResponse.json({success: false, message: err.message}, {status: 500});
  }
} 
