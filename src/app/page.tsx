import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Footer from "@/components/footer/Footer";
import CursorFollower from "@/components/hero/CursorFollower";

export default function Home() {
  return (
    <main className="bg-black overflow-hidden">
      <CursorFollower />

      <Navbar />

      <Hero />

      <Footer />
    </main>
  );
}