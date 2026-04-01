// app/api/profile/route.js
import { connectDB } from "@/lib/config/db";
import { NextResponse } from "next/server";
import User from "@/lib/models/UserModel";
import Stories from "@/lib/models/StoryModel";
import Update from "@/lib/models/UpdateModel";
import { auth } from "@/auth";

export const runtime = "nodejs";

export const GET = async () => {
  const session = await auth()
  if(!session) return NextResponse.json({success: false, message: "Not authenticated"}, {status: 401});
  const { user } = await session;
  const baseUsername = user.name
  .toLowerCase()
  .replace(/\s+/g, "")
  .replace(/[^a-z0-9]/g, "");
  let username = baseUsername;
  let counter = 1;
  
  try {
    await connectDB();
    
    let userProfile = await User.findOne({email: user.email}).populate(["stories", "updates"]);
    if(!userProfile) {
      
      // check doublicate username
      while( await User.findOne({ username })) {
        username = `${baseUsername}${counter}`;
        counter ++;
      }
      
    userProfile = await User.create({
      email: user.email,
      name: user.name,
      username: username,
      googleId: user.id,
      avatar: user.image,
    });
    }

    return NextResponse.json({
      success: true,
      user: userProfile,
    }, {status: 200});
    
  } catch (err) {
    return NextResponse.json(
      {success: false, message: err.message},
      {status: 500}
    );
  }
};
