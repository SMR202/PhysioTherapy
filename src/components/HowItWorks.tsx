"use client";

import { Calendar, UserCheck, Home, Heart } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
    {
        icon: Calendar,
        number: "01",
        title: "Book Online",
        description:
            "Choose your service, pick a convenient date & time from our real-time calendar. It takes less than 2 minutes.",
    },
    {
        icon: UserCheck,
        number: "02",
        title: "Get Matched",
        description:
            "We match you with a verified physiotherapist in your area based on your needs and location.",
    },
    {
        icon: Home,
        number: "03",
        title: "Therapist Visits",
        description:
            "Your therapist arrives at your doorstep with all the necessary equipment. No travel stress for you.",
    },
    {
        icon: Heart,
        number: "04",
        title: "Recover at Home",
        description:
            "Follow your personalized treatment plan in a comfortable environment. Track progress with follow-ups.",
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function HowItWorks() {
    return (
        <section
            id="how-it-works"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white"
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
                        Simple Process
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-primary mb-4">
                        How It <span className="text-primary">Works</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto">
                        Getting professional physiotherapy at home has never
                        been easier. Four simple steps to a healthier you.
                    </p>
                </motion.div>

                {/* Steps Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
                >
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="relative group"
                            >
                                {/* Connector line (desktop only) */}
                                {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary/30 to-primary/10 z-0" />
                                )}

                                <div className="relative bg-background hover:bg-white border-2 border-transparent hover:border-primary/20 rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-center">
                                    {/* Step Number */}
                                    <div className="text-6xl font-serif font-bold text-primary/10 absolute top-3 right-4">
                                        {step.number}
                                    </div>

                                    {/* Icon */}
                                    <div className="w-16 h-16 bg-primary/10 group-hover:bg-primary rounded-2xl flex items-center justify-center mx-auto mb-5 transition-colors duration-300">
                                        <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-serif font-bold text-text-primary mb-3">
                                        {step.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-text-secondary leading-relaxed text-sm">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
