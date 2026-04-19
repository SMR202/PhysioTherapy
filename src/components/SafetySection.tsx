"use client";

import {
    Shield,
    Award,
    UserCheck,
    BadgeCheck,
    Clock,
    Stethoscope,
} from "lucide-react";
import { motion } from "framer-motion";

const trustFeatures = [
    {
        icon: UserCheck,
        title: "Verified Therapists",
        description:
            "Every physiotherapist on our platform is thoroughly vetted, qualified, and background-checked for your complete peace of mind.",
    },
    {
        icon: Award,
        title: "Licensed Professionals",
        description:
            "All our therapists hold valid licenses and certifications. We verify credentials before they join the PhysioReach network.",
    },
    {
        icon: Shield,
        title: "Safe & Secure",
        description:
            "Your safety is our top priority. Insured sessions, transparent pricing, and a dedicated support team for every concern.",
    },
];

const badges = [
    { icon: BadgeCheck, label: "Fully Insured" },
    { icon: Stethoscope, label: "Certified Therapists" },
    { icon: UserCheck, label: "Background Checked" },
    { icon: Clock, label: "On-Time Guarantee" },
];

export default function SafetySection() {
    return (
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-background">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                        <Shield className="w-4 h-4" />
                        Your Comfort & Safety First
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-primary mb-4">
                        Why Patients{" "}
                        <span className="text-primary">Trust Us</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto">
                        We have built our platform on trust, expertise, and
                        creating a safe environment for healing.
                    </p>
                </motion.div>

                {/* Trust Features Grid */}
                <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                    {trustFeatures.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.15,
                                }}
                                className="text-center group"
                            >
                                {/* Icon Container */}
                                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white border-4 border-primary/10 group-hover:border-primary rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-110 shadow-lg">
                                    <Icon className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
                                </div>

                                {/* Title */}
                                <h3 className="text-xl sm:text-2xl font-serif font-bold text-text-primary mb-3">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-text-secondary leading-relaxed max-w-sm mx-auto">
                                    {feature.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Trust Badges */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-16 pt-12 border-t border-gray-200"
                >
                    <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12">
                        {badges.map((badge, index) => {
                            const Icon = badge.icon;
                            return (
                                <div key={index} className="text-center">
                                    <Icon className="w-10 h-10 sm:w-12 sm:h-12 text-primary mx-auto mb-2" />
                                    <p className="text-sm font-medium text-text-secondary">
                                        {badge.label}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
