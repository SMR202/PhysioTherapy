"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
    {
        question: "How does at-home physiotherapy work?",
        answer: "You book a session through our website or WhatsApp. We match you with a verified physiotherapist in your area. They arrive at your home with all necessary equipment at your scheduled time. Sessions typically last 45-60 minutes.",
    },
    {
        question: "Are your physiotherapists qualified and verified?",
        answer: "Absolutely. Every therapist on PhysioReach holds a valid physiotherapy license and has been thoroughly background-checked. We verify educational credentials, certifications, and professional experience before onboarding any therapist.",
    },
    {
        question: "What areas in Pakistan do you cover?",
        answer: "We're currently serving major cities including Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan. We're rapidly expanding to more cities. If your area isn't covered yet, sign up to be notified when we launch there.",
    },
    {
        question: "What payment methods do you accept?",
        answer: "We accept JazzCash, EasyPaisa, debit/credit cards (Visa, Mastercard, UnionPay), and cash on visit. You can also purchase session packages at discounted rates for ongoing treatment.",
    },
    {
        question: "Can I cancel or reschedule my appointment?",
        answer: "Yes! You can cancel or reschedule up to 4 hours before your appointment at no charge. Late cancellations may incur a small fee. Contact us via WhatsApp for quick rescheduling.",
    },
    {
        question: "What conditions do you treat?",
        answer: "Our therapists treat a wide range of conditions including back pain, sports injuries, post-surgical rehabilitation, chronic pain, arthritis, stroke recovery, workplace ergonomic issues, and geriatric conditions. Book a consultation and we'll match you with the right specialist.",
    },
    {
        question: "How much does a session cost?",
        answer: "Single sessions start from PKR 2,500. We offer 5-session packages (10% off) and 10-session packages (20% off). The initial consultation helps us create a personalized treatment plan with transparent pricing.",
    },
    {
        question: "How can I join PhysioReach as a therapist?",
        answer: "If you're a licensed physiotherapist, visit our 'Join Our Team' page and fill out the application form. We'll review your qualifications and get back to you within 48 hours. You'll set your own availability and serve patients in your area.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section
            id="faq"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background"
        >
            <div className="max-w-3xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-primary mb-4">
                        Frequently Asked{" "}
                        <span className="text-primary">Questions</span>
                    </h2>
                    <p className="text-lg text-text-secondary">
                        Everything you need to know about PhysioReach.
                        Can&apos;t find your answer? Chat with our AI assistant
                        or message us on WhatsApp.
                    </p>
                </motion.div>

                {/* FAQ Accordion */}
                <div className="space-y-3">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.3,
                                delay: index * 0.05,
                            }}
                            className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                        >
                            <button
                                onClick={() => toggle(index)}
                                className="w-full flex items-center justify-between p-5 sm:p-6 text-left"
                            >
                                <span className="font-semibold text-text-primary pr-4 text-sm sm:text-base">
                                    {faq.question}
                                </span>
                                <ChevronDown
                                    className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${
                                        openIndex === index ? "rotate-180" : ""
                                    }`}
                                />
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                                            <p className="text-text-secondary leading-relaxed text-sm">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
