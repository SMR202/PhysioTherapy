"use client";

import { Users, TrendingUp, Clock, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const benefits = [
    {
        icon: Clock,
        title: "Flexible Schedule",
        description:
            "Set your own availability and work hours that suit your life.",
    },
    {
        icon: Users,
        title: "Client Matching",
        description:
            "We connect you with patients in your area — no marketing needed.",
    },
    {
        icon: TrendingUp,
        title: "Grow Your Income",
        description:
            "Earn competitive rates per session. More sessions = more income.",
    },
    {
        icon: MapPin,
        title: "Work Locally",
        description:
            "Serve patients near your home. No long commutes or office rent.",
    },
];

export default function JoinTeamSection() {
    return (
        <section
            id="join"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-primary"
        >
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            <Users className="w-4 h-4" />
                            Join Our Growing Network
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                            Are You a Physiotherapist?{" "}
                            <span className="text-secondary-light">
                                Grow With Us.
                            </span>
                        </h2>
                        <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg">
                            PhysioReach is expanding across Pakistan. Join our
                            platform to connect with patients in your city, set
                            your own schedule, and build a thriving practice —
                            all without the overhead of a clinic.
                        </p>
                        <Link
                            href="/join"
                            className="inline-flex items-center gap-2 bg-white text-primary hover:bg-secondary hover:text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95"
                        >
                            Apply to Join
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>

                    {/* Right - Benefits Grid */}
                    <div className="grid sm:grid-cols-2 gap-4">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.1,
                                    }}
                                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20 hover:bg-white/20 transition-all duration-300"
                                >
                                    <Icon className="w-8 h-8 text-secondary-light mb-3" />
                                    <h3 className="text-white font-bold mb-1">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-white/70 text-sm leading-relaxed">
                                        {benefit.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
