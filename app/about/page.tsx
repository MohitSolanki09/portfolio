import Footer from "@/src/components/layout/Footer";
import Header from "@/src/components/layout/Header";
import AboutIntro from "@/src/components/sections/AboutIntro";
import AboutJourney from "@/src/components/sections/AboutJourney";
import MentalMunchies from "@/src/components/sections/MentalMunchies";
import MoveableMemories from "@/src/components/sections/MoveableMemories";

export default function AboutPage() {
    return (
        <>
            <Header />

            {/* <main className="min-h-screen bg-[#e9e9e9] pt-[110px]"> */}
            <main className="min-h-screen bg-[#e9e9e9] pt-[100px] sm:pt-[110px]">
                <AboutIntro />
                <AboutJourney />
                <MoveableMemories />
                <MentalMunchies />
            </main>

            <Footer />
        </>
    );
}