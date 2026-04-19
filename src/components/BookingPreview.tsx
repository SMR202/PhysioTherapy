"use client";

import {
    Calendar,
    Clock,
    MapPin,
    ArrowRight,
    MessageCircle,
    Shield,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "923001234567";
const WHATSAPP_MESSAGE = encodeURIComponent(
    "Hi! I'd like to book a physiotherapy consultation with PhysioReach. Please help me schedule.",
);

export default function BookingPreview() {
    return (
        <section
            id="booking"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-white"
        >
            <div className="max-w-5xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                        <Calendar className="w-4 h-4" />
                        Easy Booking Process
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-primary mb-4">
                        Book Your{" "}
                        <span className="text-primary">Consultation</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto">
                        Take the first step towards better health. Schedule
                        online or reach out on WhatsApp — we&apos;ll take care
                        of the rest.
                    </p>
                </motion.div>

                {/* Booking Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
                >
                    <div className="grid md:grid-cols-2">
                        {/* Left - Info */}
                        <div className="p-8 sm:p-10 lg:p-12">
                            <h3 className="text-2xl font-serif font-bold text-text-primary mb-6">
                                What to Expect
                            </h3>

                            <div className="space-y-5">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <Calendar className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-text-primary">
                                            Pick Your Slot
                                        </p>
                                        <p className="text-sm text-text-secondary mt-0.5">
                                            Choose from real-time available
                                            dates and times that work for you.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <Clock className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-text-primary">
                                            45-60 Min Session
                                        </p>
                                        <p className="text-sm text-text-secondary mt-0.5">
                                            Thorough assessment and personalized
                                            treatment plan creation.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-text-primary">
                                            At Your Home
                                        </p>
                                        <p className="text-sm text-text-secondary mt-0.5">
                                            Therapist comes to your doorstep
                                            with all necessary equipment.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <Shield className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-text-primary">
                                            100% Satisfaction
                                        </p>
                                        <p className="text-sm text-text-secondary mt-0.5">
                                            Not happy? We reassign a new
                                            therapist at no extra cost.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right - CTAs */}
                        <div className="bg-gradient-to-br from-primary to-primary-dark p-8 sm:p-10 lg:p-12 flex flex-col justify-center text-white">
                            <h3 className="text-2xl font-serif font-bold mb-2">
                                Ready to Get Started?
                            </h3>
                            <p className="text-white/80 mb-8">
                                Book online in 2 minutes or chat with us on
                                WhatsApp for instant assistance.
                            </p>

                            <div className="space-y-3">
                                <Link
                                    href="/book"
                                    className="flex items-center justify-center gap-2 w-full bg-white text-primary hover:bg-secondary hover:text-white py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg active:scale-95"
                                >
                                    Book Online
                                    <ArrowRight className="w-5 h-5" />
                                </Link>

                                <a
                                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20BD5A] text-white py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg active:scale-95"
                                >
                                    <MessageCircle className="w-5 h-5" />
                                    Book via WhatsApp
                                </a>
                            </div>

                            <p className="mt-6 text-center text-white/60 text-xs">
                                No commitment required • Cancel anytime •
                                Flexible payments
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
