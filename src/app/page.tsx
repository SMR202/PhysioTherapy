import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import ServicesGrid from "@/components/ServicesGrid";
import ReviewsSection from "@/components/ReviewsSection";
import PaymentOptions from "@/components/PaymentOptions";
import SafetySection from "@/components/SafetySection";
import BookingPreview from "@/components/BookingPreview";
import JoinTeamSection from "@/components/JoinTeamSection";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AIChatbot from "@/components/AIChatbot";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
    return (
        <div className="min-h-screen">
            <SmoothScroll />
            <NavBar />
            <HeroSection />
            <HowItWorks />
            <ServicesGrid />
            <ReviewsSection />
            <SafetySection />
            <PaymentOptions />
            <BookingPreview />
            <JoinTeamSection />
            <FAQ />
            <Footer />
            <WhatsAppButton />
            <AIChatbot />
        </div>
    );
}
