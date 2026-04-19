"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Quote, Filter, ThumbsUp } from "lucide-react";

const WHATSAPP_NUMBER = "923001234567";

const allReviews = [
    {
        id: 1,
        name: "Ahmed Khan",
        city: "Lahore",
        rating: 5,
        service: "Home Rehabilitation",
        date: "2025-01-10",
        text: "After my knee surgery, I was dreading the recovery process. The PhysioReach therapist who came to my home was incredibly professional and patient. Within 6 weeks, I was walking without support. Highly recommended!",
    },
    {
        id: 2,
        name: "Fatima Noor",
        city: "Karachi",
        rating: 5,
        service: "Chronic Pain Management",
        date: "2025-01-05",
        text: "I suffered from lower back pain for 3 years. Tried everything. My PhysioReach therapist not only treated the pain but taught me exercises to prevent it from coming back. Life-changing experience.",
    },
    {
        id: 3,
        name: "Usman Ali",
        city: "Islamabad",
        rating: 5,
        service: "Sports Injury Recovery",
        date: "2024-12-28",
        text: "As a cricket player, getting back on the field was my priority. The therapist understood my sport and designed a recovery plan that got me playing again in just 4 weeks. Amazing service!",
    },
    {
        id: 4,
        name: "Ayesha Malik",
        city: "Rawalpindi",
        rating: 4,
        service: "Post-Surgery Recovery",
        date: "2024-12-20",
        text: "Very professional and punctual. The therapist followed my surgeon's protocol perfectly and I could see improvements every week. The only reason for 4 stars is I wish sessions were a bit longer.",
    },
    {
        id: 5,
        name: "Dr. Hamza Siddiqui",
        city: "Faisalabad",
        rating: 5,
        service: "Geriatric Physiotherapy",
        date: "2024-12-15",
        text: "I booked PhysioReach for my elderly mother who had a fall. The therapist was so gentle and caring. My mother actually looks forward to her sessions now. Great service for seniors!",
    },
    {
        id: 6,
        name: "Sara Qureshi",
        city: "Multan",
        rating: 5,
        service: "Workplace Ergonomics",
        date: "2024-12-10",
        text: "As someone who works from home, my neck and wrists were killing me. The ergonomics assessment was eye-opening. Simple changes to my setup and daily exercises made a huge difference.",
    },
    {
        id: 7,
        name: "Bilal Ahmed",
        city: "Lahore",
        rating: 5,
        service: "Sports Injury Recovery",
        date: "2024-12-05",
        text: "Tore my ACL playing football. The recovery was tough but the PhysioReach therapist made it manageable. Every session felt like progress. I'm back to jogging now!",
    },
    {
        id: 8,
        name: "Nadia Tariq",
        city: "Karachi",
        rating: 4,
        service: "Home Rehabilitation",
        date: "2024-11-28",
        text: "Great experience overall. Booking was easy and the therapist was on time. The exercises were challenging but effective. Good value for money considering it's at-home service.",
    },
    {
        id: 9,
        name: "Hassan Raza",
        city: "Islamabad",
        rating: 5,
        service: "Chronic Pain Management",
        date: "2024-11-20",
        text: "My sciatica was so bad I couldn't sit for more than 10 minutes. After 8 sessions with my PhysioReach therapist, I can work a full day without pain. Worth every rupee!",
    },
    {
        id: 10,
        name: "Zara Khan",
        city: "Peshawar",
        rating: 5,
        service: "Post-Surgery Recovery",
        date: "2024-11-15",
        text: "Had hip replacement surgery and was worried about recovery. PhysioReach made it so convenient — the therapist came to my home and followed a structured plan. Excellent results.",
    },
];

const serviceOptions = [
    "All Services",
    "Home Rehabilitation",
    "Sports Injury Recovery",
    "Chronic Pain Management",
    "Post-Surgery Recovery",
    "Geriatric Physiotherapy",
    "Workplace Ergonomics",
];

export default function ReviewsPage() {
    const [filter, setFilter] = useState("All Services");
    const [sortBy, setSortBy] = useState<"newest" | "highest">("newest");

    const filtered = allReviews
        .filter((r) => filter === "All Services" || r.service === filter)
        .sort((a, b) =>
            sortBy === "newest"
                ? new Date(b.date).getTime() - new Date(a.date).getTime()
                : b.rating - a.rating,
        );

    const avgRating = (
        allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
    ).toFixed(1);

    return (
        <div className="min-h-screen bg-background">
            <nav className="bg-white border-b border-gray-100 px-4 py-4">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold">P</span>
                        </div>
                        <span className="text-lg font-serif font-bold text-text-primary">
                            Physio<span className="text-primary">Reach</span>
                        </span>
                    </Link>
                    <Link
                        href="/"
                        className="text-sm text-text-muted hover:text-text-primary transition-colors"
                    >
                        ← Back to Home
                    </Link>
                </div>
            </nav>

            {/* Summary */}
            <div className="bg-primary text-white py-14 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-3">
                        Patient Reviews
                    </h1>
                    <p className="text-white/70 mb-6">
                        Real experiences from real patients across Pakistan
                    </p>
                    <div className="flex items-center justify-center gap-4">
                        <div className="bg-white/10 rounded-2xl px-6 py-4 text-center">
                            <div className="text-3xl font-bold">
                                {avgRating}
                            </div>
                            <div className="flex gap-0.5 justify-center my-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-4 h-4 ${i < Math.round(Number(avgRating)) ? "fill-secondary text-secondary" : "text-white/30"}`}
                                    />
                                ))}
                            </div>
                            <div className="text-xs text-white/60">
                                Average Rating
                            </div>
                        </div>
                        <div className="bg-white/10 rounded-2xl px-6 py-4 text-center">
                            <div className="text-3xl font-bold">
                                {allReviews.length}+
                            </div>
                            <div className="text-xs text-white/60 mt-1">
                                Verified Reviews
                            </div>
                        </div>
                        <div className="bg-white/10 rounded-2xl px-6 py-4 text-center">
                            <div className="text-3xl font-bold">98%</div>
                            <div className="text-xs text-white/60 mt-1">
                                Recommend Us
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="max-w-6xl mx-auto px-4 py-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
                    <div className="flex items-center gap-2 flex-wrap">
                        <Filter className="w-4 h-4 text-text-muted" />
                        {serviceOptions.map((opt) => (
                            <button
                                key={opt}
                                onClick={() => setFilter(opt)}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                                    filter === opt
                                        ? "bg-primary text-white border-primary"
                                        : "bg-white text-text-secondary border-gray-200 hover:border-primary/30"
                                }`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                    <select
                        value={sortBy}
                        onChange={(e) =>
                            setSortBy(e.target.value as "newest" | "highest")
                        }
                        className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-text-secondary bg-white"
                    >
                        <option value="newest">Newest First</option>
                        <option value="highest">Highest Rated</option>
                    </select>
                </div>
            </div>

            {/* Reviews Grid */}
            <div className="max-w-6xl mx-auto px-4 pb-16">
                <div className="grid sm:grid-cols-2 gap-5">
                    {filtered.map((review, i) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <h3 className="font-bold text-text-primary">
                                        {review.name}
                                    </h3>
                                    <p className="text-xs text-text-muted">
                                        {review.city}
                                    </p>
                                </div>
                                <Quote className="w-6 h-6 text-primary/20" />
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                                <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, j) => (
                                        <Star
                                            key={j}
                                            className={`w-3.5 h-3.5 ${j < review.rating ? "fill-secondary text-secondary" : "text-gray-200"}`}
                                        />
                                    ))}
                                </div>
                                <span className="text-xs text-text-muted px-2 py-0.5 bg-primary/5 rounded-full">
                                    {review.service}
                                </span>
                            </div>
                            <p className="text-sm text-text-secondary leading-relaxed mb-3">
                                {review.text}
                            </p>
                            <div className="flex items-center justify-between text-xs text-text-muted">
                                <span>
                                    {new Date(review.date).toLocaleDateString(
                                        "en-PK",
                                        {
                                            year: "numeric",
                                            month: "long",
                                            day: "numeric",
                                        },
                                    )}
                                </span>
                                <button className="flex items-center gap-1 hover:text-primary transition-colors">
                                    <ThumbsUp className="w-3 h-3" /> Helpful
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
                {filtered.length === 0 && (
                    <p className="text-center text-text-muted py-12">
                        No reviews found for this filter.
                    </p>
                )}
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-12 px-4 text-center">
                <h2 className="text-2xl font-serif font-bold mb-2">
                    Ready to Experience It Yourself?
                </h2>
                <p className="text-white/70 mb-6">
                    Join hundreds of satisfied patients across Pakistan
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Link
                        href="/book"
                        className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-gray-50 transition-all"
                    >
                        Book a Consultation
                    </Link>
                    <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I'd like to book a physiotherapy session.")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#25D366] text-white px-8 py-3 rounded-full font-bold hover:bg-[#1fb855] transition-all"
                    >
                        Chat on WhatsApp
                    </a>
                </div>
            </div>
        </div>
    );
}
