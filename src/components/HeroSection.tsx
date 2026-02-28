"use client";

import { Sparkles } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
    const scrollToBooking = () => {
        const bookingSection = document.getElementById("booking");
        if (bookingSection) {
            bookingSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cream to-white">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Left Column - Text Content */}
                    <div className="order-2 lg:order-1 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 bg-sage/10 text-sage px-4 py-2 rounded-full text-sm font-medium mb-6">
                            <Sparkles className="w-4 h-4" />
                            <span>Female-Only Professional Service</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-gray-900 leading-tight mb-6">
                            Professional Healing in the Comfort of{" "}
                            <span className="text-sage">Your Home</span>
                        </h1>

                        <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
                            Expert physiotherapy care designed specifically for
                            women. Experience personalized treatment 
                            at the comfort of your own home
                            where you can truly focus on
                            your recovery.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button
                                onClick={scrollToBooking}
                                className="bg-sage hover:bg-sage/90 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95"
                            >
                                Start Your Journey
                            </button>
                            <a
                                href="tel:+1234567890"
                                className="border-2 border-sage text-sage hover:bg-sage hover:text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 active:scale-95"
                            >
                                Call Now
                            </a>
                        </div>

                        {/* Trust Indicators */}
                        <div className="mt-10 pt-10 border-t border-gray-200 grid grid-cols-3 gap-4 text-center lg:text-left">
                            <div>
                                <div className="text-3xl font-bold text-sage mb-1">
                                    500+
                                </div>
                                <div className="text-sm text-gray-600">
                                    Happy Clients
                                </div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-sage mb-1">
                                    10+
                                </div>
                                <div className="text-sm text-gray-600">
                                    Years Experience
                                </div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-sage mb-1">
                                    98%
                                </div>
                                <div className="text-sm text-gray-600">
                                    Satisfaction Rate
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Image */}
                    <div className="order-1 lg:order-2">
                        <div className="relative aspect-[4/5] sm:aspect-square rounded-3xl overflow-hidden shadow-2xl">
                            <Image
                                src="/media/sessionImage.png"
                                alt="Professional female physiotherapist providing care in a comfortable home setting"
                                fill
                                className="object-cover"
                                priority
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-sage/20 via-transparent to-transparent" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
