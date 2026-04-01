import { NextResponse } from "next/server";
import { connectDB } from "@/lib/config/db";
import Stories from "@/lib/models/StoryModel";
import User from "@/lib/models/UserModel";
import cloudinary from "@/lib/config/cloudinary";
import { auth } from "@/auth";

export const GET = async (req) => {
  try {
  await connectDB();
  
  const data = await Stories.find({});
  return NextResponse.json({success: true, data}, {status: 200});
  } catch (e) {
    return NextResponse.json({success: false, message: e.message}, {status: 500});
  }
};


export const POST = async (req) => {
  const session = await auth();
  
  if(!session) return NextResponse.json({success: false, message: "User not signed in"}, {status: 409});

  try {
  await connectDB();
  const userProfile = await User.findOne({email: session.user.email});
  if(!userProfile) return NextResponse.json({success: false, message: "user not found"}, {status: 404});
  const formData = await req.formData();
  const imageFile = formData.get("image");
  
  const imageByteData = await imageFile.arrayBuffer();
  const buffer = Buffer.from(imageByteData);
  
  const uploadResult = await new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
      folder: "story_images",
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
  
  const storyData = {
    title: formData.get("title"),
    slug: formData.get("slug"),
    content: formData.get("content"),
    category: formData.get("category"),
    image: imgUrl,
    imagePublicId: imgCId,
    authorId: userProfile._id,
    authorName: session.user.name,
    authorImage: session.user.image,
  };
  const createdStory = await Stories.create(storyData);
  userProfile.storiesId.push(createdStory._id);
  await userProfile.save();
  return NextResponse.json({success: true, message: "Story posted successfully"}, {status: 201});
  } catch (e) {
    console.log(e.message);
    return NextResponse.json({success: true, message: e.message}, {status: 500});
  }
}