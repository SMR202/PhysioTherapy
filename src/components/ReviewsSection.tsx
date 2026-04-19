"use client";

import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// Placeholder reviews — will be replaced with Supabase data
const reviews = [
    {
        id: 1,
        name: "Ahmed K.",
        city: "Lahore",
        rating: 5,
        comment:
            "After my knee surgery, I was dreading the rehab process. PhysioReach sent an amazing therapist who made recovery so much easier. Highly recommend their home visit service!",
        service: "Post-Surgery Recovery",
        date: "2 weeks ago",
    },
    {
        id: 2,
        name: "Fatima S.",
        city: "Karachi",
        rating: 5,
        comment:
            "My father had a stroke and needed regular physiotherapy. The convenience of home visits and the professionalism of the therapist exceeded our expectations. Thank you PhysioReach!",
        service: "Home Rehabilitation",
        date: "1 month ago",
    },
    {
        id: 3,
        name: "Usman R.",
        city: "Islamabad",
        rating: 5,
        comment:
            "As a cricket player, I needed specialized sports injury treatment. The therapist understood exactly what I needed. Back on the field in record time!",
        service: "Sports Injury Recovery",
        date: "3 weeks ago",
    },
    {
        id: 4,
        name: "Ayesha M.",
        city: "Rawalpindi",
        rating: 4,
        comment:
            "Been suffering from chronic back pain for years. After just 6 sessions, I feel like a new person. The payment plans made it very affordable too.",
        service: "Chronic Pain Management",
        date: "1 month ago",
    },
    {
        id: 5,
        name: "Bilal H.",
        city: "Faisalabad",
        rating: 5,
        comment:
            "Booked through WhatsApp, got a confirmation within minutes, and the therapist was at my door the next day. Seamless experience from start to finish.",
        service: "Home Rehabilitation",
        date: "5 days ago",
    },
    {
        id: 6,
        name: "Sana T.",
        city: "Multan",
        rating: 5,
        comment:
            "My grandmother needed gentle physiotherapy for her arthritic joints. The therapist was incredibly patient and caring. We've booked a monthly package now.",
        service: "Geriatric Physiotherapy",
        date: "2 weeks ago",
    },
];

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    className={`w-4 h-4 ${
                        star <= rating
                            ? "fill-secondary text-secondary"
                            : "fill-gray-200 text-gray-200"
                    }`}
                />
            ))}
        </div>
    );
}

export default function ReviewsSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const visibleCount = 3;

    const next = useCallback(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, []);

    const prev = useCallback(() => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    }, []);

    // Auto-advance every 5s
    useEffect(() => {
        const timer = setInterval(next, 5000);
        return () => clearInterval(timer);
    }, [next]);

    const getVisibleReviews = () => {
        const visible = [];
        for (let i = 0; i < visibleCount; i++) {
            visible.push(reviews[(currentIndex + i) % reviews.length]);
        }
        return visible;
    };

    return (
        <section
            id="reviews"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-background"
        >
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary-dark px-4 py-2 rounded-full text-sm font-semibold mb-4">
                        ★ 4.9 Average Rating
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-primary mb-4">
                        What Our Patients{" "}
                        <span className="text-primary">Say</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto">
                        Real stories from real patients who trusted PhysioReach
                        with their recovery journey.
                    </p>
                </motion.div>

                {/* Reviews Carousel */}
                <div className="relative">
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={currentIndex}
                            custom={direction}
                            initial={{
                                opacity: 0,
                                x: direction > 0 ? 100 : -100,
                            }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
                            transition={{ duration: 0.4 }}
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {getVisibleReviews().map((review) => (
                                <div
                                    key={review.id}
                                    className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                                >
                                    {/* Quote icon */}
                                    <Quote className="w-8 h-8 text-primary/20 mb-4" />

                                    {/* Rating */}
                                    <StarRating rating={review.rating} />

                                    {/* Comment */}
                                    <p className="mt-4 text-text-secondary leading-relaxed text-sm">
                                        &quot;{review.comment}&quot;
                                    </p>

                                    {/* Author */}
                                    <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                                        <div>
                                            <p className="font-semibold text-text-primary">
                                                {review.name}
                                            </p>
                                            <p className="text-xs text-text-muted">
                                                {review.city} • {review.service}
                                            </p>
                                        </div>
                                        <span className="text-xs text-text-muted">
                                            {review.date}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Arrows */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <button
                            onClick={prev}
                            className="w-10 h-10 rounded-full bg-white border border-gray-200 hover:border-primary hover:bg-primary/5 flex items-center justify-center transition-all"
                            aria-label="Previous reviews"
                        >
                            <ChevronLeft className="w-5 h-5 text-text-secondary" />
                        </button>

                        {/* Dots */}
                        <div className="flex gap-2">
                            {reviews.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        setDirection(
                                            idx > currentIndex ? 1 : -1,
                                        );
                                        setCurrentIndex(idx);
                                    }}
                                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                        idx === currentIndex
                                            ? "bg-primary w-6"
                                            : "bg-gray-300 hover:bg-gray-400"
                                    }`}
                                    aria-label={`Go to review ${idx + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            className="w-10 h-10 rounded-full bg-white border border-gray-200 hover:border-primary hover:bg-primary/5 flex items-center justify-center transition-all"
                            aria-label="Next reviews"
                        >
                            <ChevronRight className="w-5 h-5 text-text-secondary" />
                        </button>
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center mt-10">
                    <Link
                        href="/reviews"
                        className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-semibold transition-colors"
                    >
                        See All Reviews
                        <ChevronRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
