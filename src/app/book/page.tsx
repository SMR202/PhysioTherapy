import { Suspense } from "react";
import BookingPageContent from "@/components/BookingPageContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Book a Consultation — PhysioReach",
    description:
        "Book your physiotherapy consultation online. Choose your service, pick a time, and a verified therapist will visit you at home.",
};

export default function BookingPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center bg-background">
                    <div className="animate-pulse text-primary font-semibold">
                        Loading booking...
                    </div>
                </div>
            }
        >
            <BookingPageContent />
        </Suspense>
    );
}
