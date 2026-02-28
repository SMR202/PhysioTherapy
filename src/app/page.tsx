import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import ServicesGrid from "@/components/ServicesGrid";
import SafetySection from "@/components/SafetySection";
import BookingPreview from "@/components/BookingPreview";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
    return (
        <div className="min-h-screen">
            <SmoothScroll />
            <NavBar />
            <HeroSection />
            <ServicesGrid />
            <SafetySection />
            <BookingPreview />

            {/* Footer */}
            <footer className="bg-sage text-white py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <h3 className="text-2xl font-serif font-bold mb-4">
                        PhysioHer
                    </h3>
                    <p className="text-sage/80 mb-6 max-w-2xl mx-auto">
                        Professional physiotherapy services for women, delivered
                        with care and expertise in the comfort of your home.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm text-sage/70">
                        <a
                            href="tel:+1234567890"
                            className="hover:text-white transition-colors"
                        >
                            Call: (123) 456-7890
                        </a>
                        <span className="hidden sm:inline">•</span>
                        <a
                            href="mailto:info@physioher.com"
                            className="hover:text-white transition-colors"
                        >
                            Email: info@physioher.com
                        </a>
                        <span className="hidden sm:inline">•</span>
                        <span>Toronto & GTA</span>
                    </div>
                    <div className="mt-8 pt-8 border-t border-sage/20 text-xs text-sage/60">
                        <p>
                            © 2026 PhysioHer. All rights reserved. Licensed &
                            Insured.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
