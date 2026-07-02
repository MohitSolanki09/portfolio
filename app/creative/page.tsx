import Footer from "@/src/components/layout/Footer";
import Header from "@/src/components/layout/Header";
import CreativeComingSoon from "@/src/components/sections/CreativeComingSoon";

export default function CreativePage() {
    return (
        <>
            {/* <Header /> */}

            <main className="min-h-screen bg-[#e9e9e9]">
                <CreativeComingSoon />
            </main>

            {/* <Footer /> */}
        </>
    );
}