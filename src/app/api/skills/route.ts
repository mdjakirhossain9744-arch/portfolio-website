import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Skill from "@/models/Skill";

// ডাটাবেস থেকে সব স্কিল দেখার জন্য (GET Request)
export async function GET() {
  try {
    await connectDB();
    const skills = await Skill.find().sort({ createdAt: -1 }); // নতুন স্কিল আগে দেখাবে
    return NextResponse.json({ success: true, data: skills }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}

// ডাটাবেসে নতুন স্কিল অ্যাড করার জন্য (POST Request)
export async function POST(request: Request) {
  try {
    const { name, percentage } = await request.json();
    
    if (!name || !percentage) {
      return NextResponse.json({ success: false, error: "Name and percentage are required" }, { status: 400 });
    }

    await connectDB();
    const newSkill = await Skill.create({ name, percentage });

    return NextResponse.json({ success: true, data: newSkill }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to add skill" }, { status: 500 });
  }
}