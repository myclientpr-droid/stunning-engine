import { NextResponse } from "next/server";
import { connectDB } from "@/lib/config/db";
import Blogs from "@/lib/models/BlogModel";
import cloudinary from "@/lib/config/cloudinary";

export const GET = async (req) => {
  try {
  await connectDB();
  const data = await Blogs.find({});
  return NextResponse.json({success: true, data}, {status: 200});
  } catch (e) {
    return NextResponse.json({success: false, message: e.message}, {status: 500});
  }
}

export const POST = async (req) => {
  
  try {
  await connectDB();
  const formData = await req.formData();
  const imageFile = formData.get("image");
  
  const imageByteData = await imageFile.arrayBuffer();
  const buffer = Buffer.from(imageByteData);
  
  const uploadResult = await new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
      folder: "blog_images",
      resource_type: "auto",
      },
      (error, result) => {
        if(error) reject(error);
        else resolve(result);
      }
      ).end(buffer)
  });
  const imgUrl = uploadResult.secure_url;
  const imgCId = uploadResult.public_id;
  
  console.log(imgUrl);
  console.log(imgCId);
  
  const blogData = {
    title: formData.get("title"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    category: formData.get("category"),
    author: formData.get("author"),
    image: imgUrl,
    imagePublicId: imgCId,
  };
  
  await Blogs.create(blogData);
  console.log("✨ Blog saved")
  return NextResponse.json({success: true, message: "Blog added to the database"}, {status: 201});
  } catch (e) {
    console.log("Error: ", e);
    return NextResponse.json({success: true, message: e.message}, {status: 500});
  }
}