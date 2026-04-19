"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Users,
    TrendingUp,
    Clock,
    MapPin,
    Award,
    ArrowRight,
    Check,
    User,
    Phone,
    Mail,
    FileText,
    Briefcase,
    GraduationCap,
} from "lucide-react";

const benefits = [
    {
        icon: Clock,
        title: "Flexible Hours",
        description:
            "Set your own schedule. Work mornings, evenings, or weekends — you decide when you're available.",
    },
    {
        icon: Users,
        title: "Ready Client Base",
        description:
            "We handle marketing and client acquisition. You focus on what you do best — treating patients.",
    },
    {
        icon: TrendingUp,
        title: "Competitive Pay",
        description:
            "Earn PKR 1,500–3,000+ per session. The more sessions you complete, the more you earn.",
    },
    {
        icon: MapPin,
        title: "Work Locally",
        description:
            "Serve patients in your area. No long commutes, no clinic rent, no overhead costs.",
    },
    {
        icon: Award,
        title: "Professional Growth",
        description:
            "Access training resources, peer community, and career development opportunities.",
    },
    {
        icon: Briefcase,
        title: "Admin Support",
        description:
            "We handle scheduling, payments, and client communication. You just show up and treat.",
    },
];

const cities = [
    "Lahore",
    "Karachi",
    "Islamabad",
    "Rawalpindi",
    "Faisalabad",
    "Multan",
    "Peshawar",
    "Quetta",
    "Sialkot",
    "Gujranwala",
    "Other",
];

export default function JoinPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [city, setCity] = useState("");
    const [qualifications, setQualifications] = useState("");
    const [experience, setExperience] = useState("");
    const [specializations, setSpecializations] = useState<string[]>([]);
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const specOptions = [
        "Sports Rehabilitation",
        "Orthopedic",
        "Neurological",
        "Geriatric",
        "Pediatric",
        "Post-Surgical",
        "Chronic Pain",
        "Workplace Ergonomics",
    ];

    const toggleSpec = (spec: string) => {
        setSpecializations((prev) =>
            prev.includes(spec)
                ? prev.filter((s) => s !== spec)
                : [...prev, spec],
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await fetch("/api/join", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name,
                    email,
                    phone,
                    city,
                    qualifications,
                    experience_years: parseInt(experience) || 0,
                    specializations,
                    message,
                }),
            });
        } catch {
            // Continue even if API fails
        } finally {
            setIsSubmitting(false);
            setIsSubmitted(true);
        }
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-background">
                <nav className="bg-white border-b border-gray-100 px-4 py-4">
                    <div className="max-w-4xl mx-auto">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                                <span className="text-white font-bold">P</span>
                            </div>
                            <span className="text-lg font-serif font-bold text-text-primary">
                                Physio
                                <span className="text-primary">Reach</span>
                            </span>
                        </Link>
                    </div>
                </nav>
                <div className="max-w-lg mx-auto px-4 py-16 text-center">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                        <Check className="w-10 h-10 text-success" />
                    </motion.div>
                    <h1 className="text-3xl font-serif font-bold text-text-primary mb-4">
                        Application Submitted!
                    </h1>
                    <p className="text-text-secondary mb-8">
                        Thank you for your interest in joining PhysioReach. Our
                        team will review your application and get back to you
                        within 48 hours.
                    </p>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-dark transition-all"
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Nav */}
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

            {/* Hero */}
            <div className="bg-primary text-white py-16 sm:py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl sm:text-5xl font-serif font-bold mb-4">
                        Join the PhysioReach Network
                    </h1>
                    <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
                        Are you a licensed physiotherapist? Build a thriving
                        practice with zero overhead. Set your own hours and
                        serve patients in your city.
                    </p>
                </div>
            </div>

            {/* Benefits */}
            <div className="max-w-6xl mx-auto px-4 py-16">
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-primary text-center mb-10">
                    Why Join <span className="text-primary">PhysioReach</span>?
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {benefits.map((b, i) => {
                        const Icon = b.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow"
                            >
                                <Icon className="w-8 h-8 text-primary mb-3" />
                                <h3 className="font-bold text-text-primary mb-1">
                                    {b.title}
                                </h3>
                                <p className="text-sm text-text-secondary">
                                    {b.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Application Form */}
            <div className="bg-white py-16 px-4 border-t border-gray-100">
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-primary text-center mb-2">
                        Apply Now
                    </h2>
                    <p className="text-text-secondary text-center mb-10">
                        Fill in your details and we&apos;ll get back to you
                        within 48 hours.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-5">
                            <div>
                                <label className="flex items-center gap-1.5 text-sm font-medium text-text-primary mb-1.5">
                                    <User className="w-4 h-4" /> Full Name *
                                </label>
                                <input
                                    required
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-primary"
                                />
                            </div>
                            <div>
                                <label className="flex items-center gap-1.5 text-sm font-medium text-text-primary mb-1.5">
                                    <Phone className="w-4 h-4" /> Phone *
                                </label>
                                <input
                                    required
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="03XX XXXXXXX"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-primary"
                                />
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-5">
                            <div>
                                <label className="flex items-center gap-1.5 text-sm font-medium text-text-primary mb-1.5">
                                    <Mail className="w-4 h-4" /> Email *
                                </label>
                                <input
                                    required
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-primary"
                                />
                            </div>
                            <div>
                                <label className="flex items-center gap-1.5 text-sm font-medium text-text-primary mb-1.5">
                                    <MapPin className="w-4 h-4" /> City *
                                </label>
                                <select
                                    required
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-primary bg-white"
                                >
                                    <option value="">Select city</option>
                                    {cities.map((c) => (
                                        <option key={c} value={c}>
                                            {c}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-5">
                            <div>
                                <label className="flex items-center gap-1.5 text-sm font-medium text-text-primary mb-1.5">
                                    <GraduationCap className="w-4 h-4" />{" "}
                                    Qualifications *
                                </label>
                                <input
                                    required
                                    type="text"
                                    value={qualifications}
                                    onChange={(e) =>
                                        setQualifications(e.target.value)
                                    }
                                    placeholder="e.g., DPT, MS Physical Therapy"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-primary"
                                />
                            </div>
                            <div>
                                <label className="flex items-center gap-1.5 text-sm font-medium text-text-primary mb-1.5">
                                    <Briefcase className="w-4 h-4" /> Years of
                                    Experience *
                                </label>
                                <input
                                    required
                                    type="number"
                                    min="0"
                                    value={experience}
                                    onChange={(e) =>
                                        setExperience(e.target.value)
                                    }
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-primary"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-text-primary mb-2 block">
                                Specializations (select all that apply)
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {specOptions.map((spec) => (
                                    <button
                                        key={spec}
                                        type="button"
                                        onClick={() => toggleSpec(spec)}
                                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                                            specializations.includes(spec)
                                                ? "bg-primary text-white border-primary"
                                                : "bg-white text-text-secondary border-gray-200 hover:border-primary/30"
                                        }`}
                                    >
                                        {spec}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="flex items-center gap-1.5 text-sm font-medium text-text-primary mb-1.5">
                                <FileText className="w-4 h-4" /> Why do you want
                                to join? (optional)
                            </label>
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                rows={3}
                                placeholder="Tell us about yourself and why you'd be a great fit..."
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-primary resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white py-4 rounded-full font-bold text-lg transition-all shadow-lg active:scale-95 disabled:opacity-50"
                        >
                            {isSubmitting
                                ? "Submitting..."
                                : "Submit Application"}
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
