import { NextResponse } from "next/server";
import { login } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const { password } = await request.json();
    
    // Auth Utility তে পাসওয়ার্ড চেক করা হবে
    const success = await login(password);
    
    if (success) {
      return NextResponse.json({ success: true, message: "Logged in successfully" }, { status: 200 });
    } else {
      return NextResponse.json({ success: false, message: "Invalid password" }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}