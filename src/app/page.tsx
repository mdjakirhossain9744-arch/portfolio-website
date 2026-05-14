import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen w-full relative overflow-x-hidden">
      <section id="home"><Hero /></section>
      
      {/* নতুন Stats Section */}
      <Stats />
      
      <section id="about"><About /></section>
      <section id="projects"><Projects /></section>
      <section id="reviews"><Reviews /></section>
      <section id="contact"><Contact /></section>
      
      <footer className="border-t border-black/5 dark:border-white/5 py-10 mt-20 text-center backdrop-blur-md transition-colors relative z-10">
        <p className="text-gray-500 text-sm font-medium tracking-widest uppercase">
          © {new Date().getFullYear()} ABDULLAH AL SIYAM. All rights reserved.
        </p>
      </footer>
    </main>
  );
}