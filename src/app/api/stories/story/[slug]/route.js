//stories/[slug]/route.js
import { connectDB } from "@/lib/config/db";
import Stories from "@/lib/models/StoryModel";
import { NextResponse } from "next/server";
import User from "@/lib/models/UserModel";
import cloudinary from "@/lib/config/cloudinary";
import { auth } from "@/auth";

export const GET = async (req, {params}) => {
  const { slug } = await params;
    await connectDB();
  try {
    const story = await Stories.findOne({slug});
    if(!story) return NextResponse.json({success: false, error: "Story not found!"}, {status: 404});
    return NextResponse.json({success: true, story}, {status: 200});
  } catch (err) {
    return NextResponse.json({success: false, error: err.message}, {status: 500});
  }
};

export const DELETE = async (req, {params}) => {
  const { slug } = await params;
  const session = await auth();
  
  if(!session) return NextResponse.json({success: false, message: "User not signed in"}, {status: 409});
  try {
    await connectDB();
    const user = await User.findOne({email: session.user.email});
    if(!user) return NextResponse.json({success: false, message: "User not found"}, {status: 404});
  
    const story = await Stories.findOne({slug});
    if(!story) {
      return NextResponse.json({success: false, message: "Story not found to delete"}, {status: 404});
    }
    // check ownership
    if(!story.authorId.equals(user._id)) {
      return NextResponse.json({success: false, message: "You can only delete you own story"}, {status: 403});
    }
    
    // delete image from cloudinay
    if(story.imagePublicId) {
      await cloudinary.uploader.destroy(story.imagePublicId);
    }
    
    // delete the story document
    const deletedStory = await Stories.findOneAndDelete({slug});
    
    // delete story id from user profile 
    user.storiesId = user.storiesId.filter(id => !id.equals(story._id));
    await user.save();
    return NextResponse.json({success: true, message: "Story deleted successfully"}, {status: 200});
  } catch (err) {
    console.log(err);
    return NextResponse.json({success: false, message: err.message}, {status: 500});
  }
} 
