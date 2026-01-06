import Emails from '@/lib/models/EmailModel';
import { connectDB } from "@/lib/config/db";
import { NextResponse } from "next/server";

export const GET = async (req) => {
  await connectDB();
  try {
    const data = await Emails.find({});
    return NextResponse.json({success: true, data}, {status: 200})
  } catch (err) {
    return NextResponse.json({success: false, error: err.message}, {status: 500});
  }
};

export const POST  = async (req) => {
  const formData = await req.formData();
  const emailData = {
    email: `${formData.get("email")}`
  }
  connectDB()
  try {
    const email = await Emails.create(emailData);
    return NextResponse.json({success: true, message: "Subscribed successfully!"}, {status: 200});
  } catch (err) {
    if(err.code === 11000) {
      return NextResponse.json({success: false, message: "This email is already subscribed"}, {status: 409});
    };
    return NextResponse.json({success: false, error: err.message}, {status: 500})
  }
}

export const DELETE = async (req) => {
  const id = await req.nextUrl.searchParams.get("id");
  await connectDB();
  try {
  await Emails.findOneAndDelete(id);
  return NextResponse.json({success: true, message: "Email deleted"});
  } catch (err) {
    return NextResponse.json({success: false, error: err.message}, {status: 500});
  }
  
} 