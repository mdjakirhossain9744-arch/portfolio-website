import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import ContactInfo from "@/models/ContactInfo";
import Message from "@/models/Message";

// 1. GET: ডাটাবেস থেকে Contact Info এবং সব Messages দেখার জন্য
export async function GET() {
  try {
    await connectDB();
    const info = await ContactInfo.findOne() || {};
    const messages = await Message.find().sort({ createdAt: -1 }); // নতুন মেসেজ আগে দেখাবে
    return NextResponse.json({ success: true, info, messages }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}

// 2. POST: Contact Info আপডেট অথবা নতুন Message সেভ করার জন্য
export async function POST(request: Request) {
  try {
    await connectDB();
    const data = await request.json();

    // যদি টাইপ "update_info" হয়, তবে Contact Info আপডেট হবে (Admin)
    if (data.type === "update_info") {
      const info = await ContactInfo.findOneAndUpdate({}, data.payload, { new: true, upsert: true });
      return NextResponse.json({ success: true, info }, { status: 200 });
    } 
    // যদি টাইপ "send_message" হয়, তবে নতুন মেসেজ সেভ হবে (User/Client)
    else if (data.type === "send_message") {
      const newMessage = await Message.create(data.payload);
      return NextResponse.json({ success: true, message: "Message Sent!", data: newMessage }, { status: 201 });
    }

    return NextResponse.json({ success: false, error: "Invalid Type" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to process request" }, { status: 500 });
  }
}

// 3. DELETE: মেসেজ ডিলিট করার জন্য
export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    
    if (!id) {
      return NextResponse.json({ success: false, error: "Message ID is required" }, { status: 400 });
    }

    await connectDB();
    await Message.findByIdAndDelete(id);
    
    return NextResponse.json({ success: true, message: "Deleted successfully" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete" }, { status: 500 });
  }
}