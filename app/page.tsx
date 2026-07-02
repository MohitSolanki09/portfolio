import Footer from "@/src/components/layout/Footer";
import Header from "@/src/components/layout/Header";
import ApproachStyle from "@/src/components/sections/ApproachStyle";
import ExperienceShowcase from "@/src/components/sections/ExperienceShowcase";
import FeaturedWork from "@/src/components/sections/FeaturedWork";
import Hero from "@/src/components/sections/Hero";

export default function Home() {
  return (
    <>
      <Header />

      {/* <main className="min-h-screen bg-[#e9e9e9] pt-[110px]"> */}
      <main className="min-h-screen bg-[#e9e9e9] pt-[20px] sm:pt-[110px]">
        <Hero />
        <FeaturedWork />
        <ApproachStyle />
        <ExperienceShowcase />
      </main>

      <Footer />
    </>
  );
}