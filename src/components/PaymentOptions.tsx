"use client";

import { CreditCard, Smartphone, Banknote, Shield, Check } from "lucide-react";
import { motion } from "framer-motion";

const paymentMethods = [
    {
        icon: Smartphone,
        name: "JazzCash",
        description: "Pay instantly via JazzCash mobile wallet",
        color: "bg-red-500",
    },
    {
        icon: Smartphone,
        name: "EasyPaisa",
        description: "Quick payment through EasyPaisa",
        color: "bg-green-600",
    },
    {
        icon: CreditCard,
        name: "Debit/Credit Card",
        description: "Visa, Mastercard & UnionPay accepted",
        color: "bg-blue-600",
    },
    {
        icon: Banknote,
        name: "Cash on Visit",
        description: "Pay the therapist directly at your session",
        color: "bg-secondary",
    },
];

const paymentPlans = [
    {
        name: "Single Session",
        sessions: 1,
        price: "PKR 2,500",
        perSession: "PKR 2,500/session",
        discount: null,
        popular: false,
    },
    {
        name: "5-Session Pack",
        sessions: 5,
        price: "PKR 11,250",
        perSession: "PKR 2,250/session",
        discount: "Save 10%",
        popular: true,
    },
    {
        name: "10-Session Pack",
        sessions: 10,
        price: "PKR 20,000",
        perSession: "PKR 2,000/session",
        discount: "Save 20%",
        popular: false,
    },
];

export default function PaymentOptions() {
    return (
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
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
                        Secure Payments
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-text-primary mb-4">
                        Flexible{" "}
                        <span className="text-primary">Payment Plans</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto">
                        Choose the payment method that works for you. Save more
                        with our session packages.
                    </p>
                </motion.div>

                {/* Payment Plans */}
                <div className="grid sm:grid-cols-3 gap-6 lg:gap-8 mb-16">
                    {paymentPlans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative rounded-3xl p-6 sm:p-8 border-2 transition-all duration-300 hover:shadow-xl ${
                                plan.popular
                                    ? "border-primary bg-primary/5 shadow-lg scale-105"
                                    : "border-gray-200 bg-white hover:border-primary/30"
                            }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1 rounded-full">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-xl font-serif font-bold text-text-primary mb-2">
                                {plan.name}
                            </h3>
                            <div className="mb-4">
                                <span className="text-3xl sm:text-4xl font-bold text-text-primary">
                                    {plan.price}
                                </span>
                            </div>
                            <p className="text-sm text-text-secondary mb-1">
                                {plan.perSession}
                            </p>
                            {plan.discount && (
                                <span className="inline-block mt-1 text-xs font-semibold text-success bg-success/10 px-2 py-0.5 rounded-full">
                                    {plan.discount}
                                </span>
                            )}

                            <ul className="mt-6 space-y-3">
                                <li className="flex items-center gap-2 text-sm text-text-secondary">
                                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                                    {plan.sessions} physiotherapy session
                                    {plan.sessions > 1 ? "s" : ""}
                                </li>
                                <li className="flex items-center gap-2 text-sm text-text-secondary">
                                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                                    Home visit included
                                </li>
                                <li className="flex items-center gap-2 text-sm text-text-secondary">
                                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                                    Personalized treatment plan
                                </li>
                                {plan.sessions >= 5 && (
                                    <li className="flex items-center gap-2 text-sm text-text-secondary">
                                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                                        Priority scheduling
                                    </li>
                                )}
                                {plan.sessions >= 10 && (
                                    <li className="flex items-center gap-2 text-sm text-text-secondary">
                                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                                        Free follow-up consultation
                                    </li>
                                )}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Payment Methods */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h3 className="text-center text-xl font-serif font-bold text-text-primary mb-8">
                        Accepted Payment Methods
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {paymentMethods.map((method) => {
                            const Icon = method.icon;
                            return (
                                <div
                                    key={method.name}
                                    className="flex flex-col items-center gap-3 p-5 bg-background rounded-2xl border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all duration-300"
                                >
                                    <div
                                        className={`w-12 h-12 ${method.color} rounded-xl flex items-center justify-center`}
                                    >
                                        <Icon className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="text-center">
                                        <p className="font-semibold text-text-primary text-sm">
                                            {method.name}
                                        </p>
                                        <p className="text-xs text-text-muted mt-0.5">
                                            {method.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
