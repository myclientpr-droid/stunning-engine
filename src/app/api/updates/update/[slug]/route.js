//api/updates/update/[slug]/route.js
import { connectDB } from "@/lib/config/db";
import { NextResponse } from "next/server";
import Updates from '@/lib/models/UpdateModel';
import { auth } from "@/auth";
import cloudinary from "@/lib/config/cloudinary";
import User from '@/lib/models/UserModel';

export const GET = async (req, {params}) => {
  const { slug } = await params;
  try {
    await connectDB();
    const update = await Updates.findOne({slug});
    if(!update) {
      return NextResponse.json({success:false, message: "Update not found."}, {status: 404});
    }
    return NextResponse.json({success: true, update}, {status: 200});
  } catch (err) {
    return NextResponse.json({success: true, message: err.message}, {status: 500});
  }
};

export const DELETE = async (req, {params}) => {
  const { slug } = await params;
  const session = await auth();
  try {
    await connectDB();
    if(!session) return NextResponse.json({success: false, message: "You are no signed in."}, {status: 409});
    const user = await User.findOne({email: session.user.email});
    if(!user) return NextResponse.json({success: false, message: "User not found"}, {status: 404});
    
    const update = await Updates.findOne({slug});
    if(!update) {
      return NextResponse.json({success: false, message : "Update not found to delete"}, {status: 404});
    };
    // check update ownership to delete
    if(!update.author.user_id.equals(user._id)) return NextResponse.json({
      success: false,
      message: "You can only delete you own update",
    }, {status: 409});
    
    // delete image from cloudinary
    if(update.coverImage.publicId) {
      await cloudinary.uploader.destroy(update.coverImage.publicId);
    }
    // delete the update
    const deletedUpdate = await Updates.findOneAndDelete({slug});
    user.updatesId = user.updatesId.filter(id => !id.equals(update._id));
    await user.save();
    return NextResponse.json({success: true, message: "Update deleted successfully."}, {status: 200});
  } catch (err) {
    return NextResponse.json({success: false, message : err.message}, {status: 500});
  }
  
}