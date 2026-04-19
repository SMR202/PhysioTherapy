"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "923001234567"; // Replace with actual number
const WHATSAPP_MESSAGE = encodeURIComponent(
    "Hi! I'd like to book a physiotherapy consultation with PhysioReach.",
);

export default function HeroSection() {
    return (
        <section className="relative py-12 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-white to-primary/5 overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto relative">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                    {/* Left Column - Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="order-2 lg:order-1 text-center lg:text-left"
                    >
                        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                            Now Serving Across Pakistan
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-text-primary leading-[1.1] mb-6">
                            Expert Physiotherapy,{" "}
                            <span className="text-primary">Right at Your</span>{" "}
                            <span className="text-primary">Doorstep</span>
                        </h1>

                        <p className="text-lg sm:text-xl text-text-secondary leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                            Experience personalized physiotherapy care in the
                            comfort of your own home. Our verified professionals
                            come to you — so you can truly focus on your
                            recovery.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link
                                href="/book"
                                className="group bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2"
                            >
                                Book Consultation
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <a
                                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 active:scale-95 flex items-center justify-center gap-2"
                            >
                                <MessageCircle className="w-5 h-5" />
                                Chat on WhatsApp
                            </a>
                        </div>

                        {/* Quick trust line */}
                        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start text-sm text-text-muted">
                            <span className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-success rounded-full" />
                                Verified Therapists
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-success rounded-full" />
                                Flexible Scheduling
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-success rounded-full" />
                                Secure Payments
                            </span>
                        </div>
                    </motion.div>

                    {/* Right Column - Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="order-1 lg:order-2"
                    >
                        <div className="relative">
                            <div className="relative aspect-[4/5] sm:aspect-square rounded-3xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/media/sessionImage.png"
                                    alt="Professional physiotherapist providing expert care in a comfortable home setting"
                                    fill
                                    className="object-cover"
                                    priority
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
                            </div>

                            {/* Floating badges */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.8, duration: 0.5 }}
                                className="absolute -left-4 bottom-8 bg-white rounded-2xl shadow-xl p-4 border border-gray-100 hidden sm:block"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                                        <span className="text-success text-lg">
                                            ✓
                                        </span>
                                    </div>
                                    <div>
                                        <p className="text-xs text-text-muted">
                                            Average Rating
                                        </p>
                                        <p className="font-bold text-text-primary">
                                            4.9 ★ (200+ Reviews)
                                        </p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1.0, duration: 0.5 }}
                                className="absolute -right-4 top-8 bg-white rounded-2xl shadow-xl p-4 border border-gray-100 hidden sm:block"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                                        <span className="text-primary text-lg">
                                            🏠
                                        </span>
                                    </div>
                                    <div>
                                        <p className="text-xs text-text-muted">
                                            Home Visits
                                        </p>
                                        <p className="font-bold text-text-primary">
                                            Across Pakistan
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
