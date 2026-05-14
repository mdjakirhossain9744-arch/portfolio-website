import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Profile from "@/models/Profile";

// ডাটাবেস থেকে প্রোফাইল ডাটা দেখার জন্য
export async function GET() {
  try {
    await connectDB();
    const profile = await Profile.findOne(); // যেহেতু প্রোফাইল একটাই হবে, তাই findOne()
    return NextResponse.json({ success: true, data: profile }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}

// প্রোফাইল ডাটা আপডেট করার জন্য
export async function POST(request: Request) {
  try {
    const data = await request.json();
    await connectDB();
    
    // upsert: true মানে হলো—যদি ডাটাবেসে প্রোফাইল না থাকে তবে নতুন বানাবে, আর থাকলে আপডেট করবে।
    const profile = await Profile.findOneAndUpdate({}, data, { new: true, upsert: true });

    return NextResponse.json({ success: true, data: profile }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update profile" }, { status: 500 });
  }
}