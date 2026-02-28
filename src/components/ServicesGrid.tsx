"use client";

import { Home, Baby, Activity } from "lucide-react";

const services = [
    {
        icon: Home,
        title: "Home Rehabilitation",
        description:
            "Personalized recovery programs delivered in your safe space. From post-surgery care to chronic pain management, we bring expert treatment to you.",
        benefits: [
            "Custom treatment plans",
            "Flexible scheduling",
            "Familiar environment",
        ],
    },
    {
        icon: Baby,
        title: "Post-Partum Care",
        description:
            "Specialized support for new mothers. Address pelvic floor recovery, diastasis recti, and regain your strength at your own pace.",
        benefits: ["Pelvic floor therapy", "Core strengthening", "Pain relief"],
    },
    {
        icon: Activity,
        title: "Sports Recovery",
        description:
            "Get back in the game with targeted rehabilitation. Whether you're an athlete or weekend warrior, we'll help you recover stronger.",
        benefits: [
            "Injury prevention",
            "Performance optimization",
            "Fast recovery",
        ],
    },
];

export default function ServicesGrid() {
    return (
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4">
                        Specialized Care for{" "}
                        <span className="text-sage">Your Needs</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                        Every woman deserves personalized attention. Choose the
                        service that fits your journey.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={index}
                                className="group bg-cream hover:bg-white border-2 border-sage/10 hover:border-sage/30 rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                            >
                                {/* Icon */}
                                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-sage/10 group-hover:bg-sage rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
                                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-sage group-hover:text-white transition-colors duration-300" />
                                </div>

                                {/* Title */}
                                <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 mb-3">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-600 leading-relaxed mb-6">
                                    {service.description}
                                </p>

                                {/* Benefits */}
                                <ul className="space-y-2">
                                    {service.benefits.map((benefit, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-center gap-2 text-sm text-gray-700"
                                        >
                                            <div className="w-1.5 h-1.5 bg-rose rounded-full" />
                                            <span>{benefit}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA */}
                                <button className="mt-6 w-full text-sage group-hover:text-white bg-transparent group-hover:bg-sage border-2 border-sage px-6 py-3 rounded-full font-medium transition-all duration-300">
                                    Learn More
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
