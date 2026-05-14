import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Project from "@/models/Project";

// 1. GET: সব প্রজেক্ট দেখার জন্য
export async function GET() {
  try {
    await connectDB();
    const projects = await Project.find().sort({ createdAt: -1 }); // নতুন প্রজেক্ট আগে দেখাবে
    return NextResponse.json({ success: true, data: projects }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}

// 2. POST: নতুন প্রজেক্ট অ্যাড করার জন্য
export async function POST(request: Request) {
  try {
    const data = await request.json();
    await connectDB();
    const newProject = await Project.create(data);
    return NextResponse.json({ success: true, data: newProject }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to add project" }, { status: 500 });
  }
}

// 3. DELETE: প্রজেক্ট ডিলিট করার জন্য
export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    await connectDB();
    await Project.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: "Deleted successfully" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete" }, { status: 500 });
  }
}