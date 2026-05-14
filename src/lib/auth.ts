import { cookies } from "next/headers";

// এন্টারপ্রাইজ সিস্টেমে পাসওয়ার্ড আমরা Environment Variable এ রাখি
// আপাতত টেস্ট করার জন্য আমরা ডিফল্ট একটি পাসওয়ার্ড দিচ্ছি। (পরে এটি পালটে দেব)
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "siyam123";

// লগইন চেক করার ফাংশন
export async function isAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token");
  return token?.value === "authenticated";
}

// লগইন করার ফাংশন
export async function login(password: string) {
  if (password === ADMIN_PASSWORD) {
    const cookieStore = await cookies();
    cookieStore.set("admin_token", "authenticated", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // ৭ দিন লগইন থাকবে
      path: "/",
    });
    return true;
  }
  return false;
}

// লগআউট করার ফাংশন
export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_token");
}