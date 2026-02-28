"use client";

import { Shield, Award, Heart } from "lucide-react";

const trustFeatures = [
    {
        icon: Heart,
        title: "Female-Only Service",
        description:
            "Work with a female physiotherapist who understands your unique needs and creates a comfortable, judgment-free environment.",
    },
    {
        icon: Award,
        title: "Registered Professional",
        description:
            "Fully licensed and certified with 10+ years of experience. Member of the Canadian Physiotherapy Association.",
    },
    {
        icon: Shield,
        title: "Safe Home Environment",
        description:
            "Your safety is our priority. All sessions are professional, private, and conducted with the highest standards of care.",
    },
];

export default function SafetySection() {
    return (
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-cream">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12 sm:mb-16">
                    <div className="inline-flex items-center gap-2 bg-rose/10 text-rose px-4 py-2 rounded-full text-sm font-medium mb-4">
                        <Shield className="w-4 h-4" />
                        <span>Your Comfort & Safety First</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4">
                        Why Women <span className="text-sage">Choose Us</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                        We've built our practice on trust, expertise, and
                        creating a safe space for healing.
                    </p>
                </div>

                {/* Trust Features Grid */}
                <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                    {trustFeatures.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div key={index} className="text-center group">
                                {/* Icon Container */}
                                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white border-4 border-sage/20 group-hover:border-sage rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-110 shadow-lg">
                                    <Icon className="w-10 h-10 sm:w-12 sm:h-12 text-sage" />
                                </div>

                                {/* Title */}
                                <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 mb-3">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Additional Trust Indicators */}
                <div className="mt-16 pt-12 border-t border-sage/10">
                    <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12">
                        <div className="text-center">
                            <Shield className="w-12 h-12 text-sage mx-auto mb-2" />
                            <p className="text-sm font-medium text-gray-700">
                                Fully Insured
                            </p>
                        </div>
                        <div className="text-center">
                            <Award className="w-12 h-12 text-sage mx-auto mb-2" />
                            <p className="text-sm font-medium text-gray-700">
                                CPA Certified
                            </p>
                        </div>
                        <div className="text-center">
                            <Heart className="w-12 h-12 text-sage mx-auto mb-2" />
                            <p className="text-sm font-medium text-gray-700">
                                Client Focused
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
