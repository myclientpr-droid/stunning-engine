import { connectDB } from "@/lib/config/db";
import { NextResponse } from "next/server";
import Updates from '@/lib/models/UpdateModel';
import { auth } from "@/auth";
import cloudinary from "@/lib/config/cloudinary";
import User from "@/lib/models/UserModel";

export const GET = async (req) => {
  try {
    await connectDB();
    const data = await Updates.find({});
    return NextResponse.json({success: true, updates: data}, {status: 200});
  } catch (e) {
    return NextResponse.json({success: false, message : e.message}, {status: 500})
  }
}

export const POST = async (req) => {
  const session = await auth();
  try {
    await connectDB();
    if(!session) return NextResponse.json({success: false, message: "Please signin to your account."}, {status: 409});
    const userProfile = await User.findOne({email: session.user.email});
    if(!userProfile) return NextResponse.json({success:false, message: "User not found"}, {status: 404});
    
    const formData = await req.formData();
    const imageFile = formData.get("image");
    const imageByteData = await imageFile.arrayBuffer();
    const buffer = Buffer.from(imageByteData);
    
    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          folder: "updates",
          resouse_type: "auto",
        },
        (error, result) => {
          if(error) reject(error)
          else resolve(result)
        }).end(buffer);
    });
    const imgUrl = uploadResult.secure_url;
    const imgCId = uploadResult.public_id;
    
    const updateData = {
      title: formData.get("title"),
      slug: formData.get("slug"),
      content: formData.get("content"),
      summary: formData.get("summary"),
      category: formData.get("category"),
      author: {
        user_id: userProfile._id,
        name: session.user.name,
        avatar: session.user.image,
      },
      coverImage: {
        url: imgUrl,
        publicId: imgCId,
        caption: formData.get("title"),
      },
      tags: formData.get("tags"),
      relatedLinks: formData.get("relatedLinks"),
    }
    
    const update = await Updates.create(updateData);
    userProfile.updatesId.push(update._id);
    await userProfile.save();
    return NextResponse.json({success: true, message: "Update created successfully"}, {status: 201});
  } catch (e) {
    return NextResponse.json({success: false, message: e.message}, {status: 500});
  }
}


