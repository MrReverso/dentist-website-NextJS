import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Promo } from "@/components/sections/Promo";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            <Hero />
            <Services />
            <Promo />
            <BlogPreview />
            <Footer />
        </div>
    );
}
