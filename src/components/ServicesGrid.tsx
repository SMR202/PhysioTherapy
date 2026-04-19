"use client";

import {
    Home,
    Activity,
    Brain,
    Bone,
    Users,
    Briefcase,
    ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const services = [
    {
        icon: Home,
        slug: "home-rehabilitation",
        title: "Home Rehabilitation",
        description:
            "Personalized recovery programs delivered in your safe space. From post-surgery care to chronic pain management, expert treatment comes to you.",
        benefits: [
            "Post-surgery recovery",
            "Chronic pain management",
            "Mobility restoration",
        ],
        price: "Starting from PKR 2,500",
    },
    {
        icon: Activity,
        slug: "sports-injury-recovery",
        title: "Sports Injury Recovery",
        description:
            "Get back in the game with targeted rehabilitation. Whether you're an athlete or weekend warrior, recover stronger and faster.",
        benefits: [
            "Injury prevention",
            "Performance optimization",
            "Rapid recovery",
        ],
        price: "Starting from PKR 3,000",
    },
    {
        icon: Brain,
        slug: "chronic-pain-management",
        title: "Chronic Pain Management",
        description:
            "Long-term strategies to manage and reduce chronic pain. Evidence-based techniques for lasting relief without dependency on medication.",
        benefits: [
            "Back & neck pain",
            "Arthritis management",
            "Nerve pain relief",
        ],
        price: "Starting from PKR 2,500",
    },
    {
        icon: Bone,
        slug: "post-surgery-recovery",
        title: "Post-Surgery Recovery",
        description:
            "Specialized rehabilitation after orthopedic surgeries. Structured programs to regain strength, flexibility, and independence faster.",
        benefits: [
            "Joint replacement rehab",
            "Fracture recovery",
            "Scar tissue management",
        ],
        price: "Starting from PKR 3,000",
    },
    {
        icon: Users,
        slug: "geriatric-physiotherapy",
        title: "Geriatric Physiotherapy",
        description:
            "Compassionate care for elderly patients. Improve balance, prevent falls, and maintain independence with gentle, effective therapy.",
        benefits: [
            "Balance improvement",
            "Fall prevention",
            "Strength building",
        ],
        price: "Starting from PKR 2,500",
    },
    {
        icon: Briefcase,
        slug: "workplace-ergonomics",
        title: "Workplace Ergonomics",
        description:
            "Address posture issues and repetitive strain from desk work. Custom ergonomic assessments and corrective exercise programs.",
        benefits: [
            "Posture correction",
            "RSI treatment",
            "Ergonomic assessment",
        ],
        price: "Starting from PKR 2,000",
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ServicesGrid() {
    return (
        <section
            id="services"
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
                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                        Our Services
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-primary mb-4">
                        Specialized Care for{" "}
                        <span className="text-primary">Every Need</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto">
                        Comprehensive physiotherapy services tailored to your
                        unique condition. Choose what fits your recovery
                        journey.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                >
                    {services.map((service) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={service.slug}
                                variants={cardVariants}
                                className="group bg-background hover:bg-white border-2 border-transparent hover:border-primary/20 rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                            >
                                {/* Icon */}
                                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 group-hover:bg-primary rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300">
                                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary group-hover:text-white transition-colors duration-300" />
                                </div>

                                {/* Title */}
                                <h3 className="text-xl sm:text-2xl font-serif font-bold text-text-primary mb-3">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="text-text-secondary leading-relaxed mb-4 text-sm">
                                    {service.description}
                                </p>

                                {/* Benefits */}
                                <ul className="space-y-2 mb-4">
                                    {service.benefits.map((benefit, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-center gap-2 text-sm text-text-primary"
                                        >
                                            <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                                            <span>{benefit}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Price */}
                                <p className="text-sm font-semibold text-primary mb-5">
                                    {service.price}
                                </p>

                                {/* CTA */}
                                <Link
                                    href={`/book?service=${service.slug}`}
                                    className="flex items-center justify-center gap-2 w-full text-white bg-primary hover:bg-primary-dark border-2 border-primary px-6 py-3 rounded-full font-medium transition-all duration-300 group-hover:shadow-lg"
                                >
                                    Book Consultation
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
