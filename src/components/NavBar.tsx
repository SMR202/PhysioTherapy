"use client";

import { Calendar } from "lucide-react";

export default function NavBar() {
    const scrollToBooking = () => {
        const bookingSection = document.getElementById("booking");
        if (bookingSection) {
            bookingSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <nav className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-sage/10 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 sm:h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <h2 className="text-xl sm:text-2xl font-serif font-bold text-sage">
                            PhysioHer
                        </h2>
                    </div>

                    {/* CTA Button */}
                    <button
                        onClick={scrollToBooking}
                        className="bg-sage hover:bg-sage/90 text-white px-4 sm:px-8 py-2.5 sm:py-3 rounded-full font-medium text-sm sm:text-base transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 active:scale-95"
                    >
                        <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span className="hidden sm:inline">
                            Book Assessment
                        </span>
                        <span className="sm:hidden">Book Now</span>
                    </button>
                </div>
            </div>
        </nav>
    );
}
