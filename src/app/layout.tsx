import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader"; // ইম্পোর্ট করা হলো

export const metadata: Metadata = {
  title: "ABDULLAH AL SIYAM | Creative Graphic Designer",
  description: "Premium Portfolio Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="antialiased bg-[#f8fafc] text-gray-900 dark:bg-[#050505] dark:text-white transition-colors duration-500 cursor-none">
        <ThemeProvider attribute="class" defaultTheme="dark">
          <Preloader /> {/* সবার আগে লোডার দেখাবে */}
          <CustomCursor />
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}