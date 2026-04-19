import { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
    Clock,
    CreditCard,
    Star,
    Check,
    ArrowLeft,
} from "lucide-react";

const services = [
    {
        slug: "home-rehabilitation",
        title: "Home Rehabilitation",
        price: 2500,
        duration: "45–60 min",
        description:
            "Recover from injuries, surgeries, or illnesses in the comfort of your home. Our therapists design personalized exercise programs and use hands-on techniques to restore your mobility, strength, and independence — without the need to visit a clinic.",
        benefits: [
            "Personalized recovery plan",
            "Mobility & balance restoration",
            "Pain reduction techniques",
            "Progress tracking every session",
            "Home exercise program included",
        ],
        idealFor: [
            "Post-surgery recovery",
            "Stroke rehabilitation",
            "Fracture healing",
            "Bed rest recovery",
            "Elderly patients",
        ],
    },
    {
        slug: "sports-injury-recovery",
        title: "Sports Injury Recovery",
        price: 3000,
        duration: "45–60 min",
        description:
            "Get back in the game faster. Our sports physiotherapy specialists combine evidence-based rehab protocols with hands-on treatment to help athletes of all levels recover from injuries and prevent future ones.",
        benefits: [
            "Sport-specific rehabilitation",
            "Injury prevention strategies",
            "Performance optimization",
            "Taping & bracing techniques",
            "Return-to-sport protocols",
        ],
        idealFor: [
            "Ligament sprains & tears",
            "Muscle strains",
            "Tendinitis",
            "Rotator cuff injuries",
            "Runner's knee",
        ],
    },
    {
        slug: "chronic-pain-management",
        title: "Chronic Pain Management",
        price: 2500,
        duration: "45–60 min",
        description:
            "Living with persistent pain doesn't have to be your reality. Our therapists use a multi-modal approach — manual therapy, therapeutic exercises, and education — to help you manage and reduce chronic pain conditions.",
        benefits: [
            "Multi-modal pain reduction",
            "Manual therapy techniques",
            "Postural correction",
            "Lifestyle & ergonomic advice",
            "Long-term management plan",
        ],
        idealFor: [
            "Lower back pain",
            "Neck & shoulder pain",
            "Arthritis",
            "Fibromyalgia",
            "Sciatica",
        ],
    },
    {
        slug: "post-surgery-recovery",
        title: "Post-Surgery Recovery",
        price: 3000,
        duration: "45–60 min",
        description:
            "Maximize your surgical outcomes with expert post-operative physiotherapy. We follow surgeon-approved protocols to ensure safe, effective recovery — helping you regain strength and function step by step.",
        benefits: [
            "Surgeon-approved protocols",
            "Scar tissue management",
            "Range of motion restoration",
            "Strength rebuilding",
            "Coordination with your doctor",
        ],
        idealFor: [
            "Knee replacement",
            "Hip replacement",
            "ACL reconstruction",
            "Spinal surgery",
            "Cardiac surgery",
        ],
    },
    {
        slug: "geriatric-physiotherapy",
        title: "Geriatric Physiotherapy",
        price: 2500,
        duration: "45–60 min",
        description:
            "Specialized care for our elderly patients. We focus on improving mobility, reducing fall risk, and maintaining independence through gentle yet effective therapeutic exercises tailored to seniors.",
        benefits: [
            "Fall prevention programs",
            "Gentle mobility exercises",
            "Balance training",
            "Joint pain relief",
            "Caregiver education",
        ],
        idealFor: [
            "Age-related mobility issues",
            "Osteoporosis management",
            "Post-fall rehabilitation",
            "Parkinson's disease",
            "General deconditioning",
        ],
    },
    {
        slug: "workplace-ergonomics",
        title: "Workplace Ergonomics",
        price: 2000,
        duration: "30–45 min",
        description:
            "Prevent pain before it starts. Our ergonomics assessments analyze your workspace setup and daily habits, then provide actionable corrections and exercise routines to keep you healthy and productive.",
        benefits: [
            "Workstation assessment",
            "Posture correction",
            "Desk exercise routines",
            "Repetitive strain prevention",
            "Ergonomic equipment advice",
        ],
        idealFor: [
            "Desk and office workers",
            "Remote workers",
            "Tech professionals",
            "Anyone with repetitive tasks",
            "Neck & wrist pain sufferers",
        ],
    },
];

type Params = Promise<{ slug: string }>;

export async function generateMetadata({
    params,
}: {
    params: Params;
}): Promise<Metadata> {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);
    if (!service) return { title: "Service Not Found — PhysioReach" };
    return {
        title: `${service.title} — PhysioReach Pakistan`,
        description: service.description.slice(0, 160),
    };
}

export function generateStaticParams() {
    return services.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
    params,
}: {
    params: Params;
}) {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);

    if (!service) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center text-center px-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-text-primary mb-4">
                        Service Not Found
                    </h1>
                    <Link
                        href="/#services"
                        className="text-primary font-semibold hover:underline"
                    >
                        ← Back to Services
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
                        href="/#services"
                        className="text-sm text-text-muted hover:text-text-primary transition-colors flex items-center gap-1"
                    >
                        <ArrowLeft className="w-4 h-4" /> All Services
                    </Link>
                </div>
            </nav>

            {/* Hero */}
            <div className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 sm:py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <Link
                        href="/#services"
                        className="text-white/60 hover:text-white text-sm mb-4 inline-flex items-center gap-1"
                    >
                        <ArrowLeft className="w-3 h-3" /> Services
                    </Link>
                    <h1 className="text-3xl sm:text-5xl font-serif font-bold mb-4">
                        {service.title}
                    </h1>
                    <p className="text-lg text-white/80 max-w-2xl mb-6">
                        {service.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                        <span className="flex items-center gap-1.5 bg-white/10 px-4 py-2 rounded-full">
                            <CreditCard className="w-4 h-4" /> PKR{" "}
                            {service.price.toLocaleString()} / session
                        </span>
                        <span className="flex items-center gap-1.5 bg-white/10 px-4 py-2 rounded-full">
                            <Clock className="w-4 h-4" /> {service.duration}
                        </span>
                        <span className="flex items-center gap-1.5 bg-white/10 px-4 py-2 rounded-full">
                            <Star className="w-4 h-4 fill-current" /> 4.9 Rating
                        </span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-6xl mx-auto px-4 py-14 grid lg:grid-cols-3 gap-10">
                {/* Left: Details */}
                <div className="lg:col-span-2 space-y-10">
                    <div>
                        <h2 className="text-xl font-serif font-bold text-text-primary mb-4">
                            What You Get
                        </h2>
                        <ul className="space-y-3">
                            {service.benefits.map((b, i) => (
                                <li
                                    key={i}
                                    className="flex items-start gap-3 text-text-secondary"
                                >
                                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                    {b}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-xl font-serif font-bold text-text-primary mb-4">
                            Ideal For
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {service.idealFor.map((item, i) => (
                                <span
                                    key={i}
                                    className="px-4 py-1.5 bg-primary/5 text-primary text-sm rounded-full font-medium"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h2 className="text-xl font-serif font-bold text-text-primary mb-4">
                            How It Works
                        </h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {[
                                {
                                    step: "1",
                                    text: "Book online or via WhatsApp",
                                },
                                {
                                    step: "2",
                                    text: "Get matched with a specialist",
                                },
                                {
                                    step: "3",
                                    text: "Therapist visits your home",
                                },
                                {
                                    step: "4",
                                    text: "Recover with expert guidance",
                                },
                            ].map((item) => (
                                <div
                                    key={item.step}
                                    className="flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100"
                                >
                                    <span className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-sm">
                                        {item.step}
                                    </span>
                                    <span className="text-text-secondary text-sm">
                                        {item.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right: Booking Card */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24 shadow-lg">
                        <h3 className="text-lg font-bold text-text-primary mb-1">
                            Book This Service
                        </h3>
                        <p className="text-sm text-text-muted mb-4">
                            Starting from PKR {service.price.toLocaleString()}
                        </p>
                        <div className="space-y-3 mb-6 text-sm text-text-secondary">
                            <div className="flex items-center justify-between py-2 border-b border-gray-50">
                                <span>Duration</span>
                                <span className="font-medium text-text-primary">
                                    {service.duration}
                                </span>
                            </div>
                            <div className="flex items-center justify-between py-2 border-b border-gray-50">
                                <span>Location</span>
                                <span className="font-medium text-text-primary">
                                    At your home
                                </span>
                            </div>
                            <div className="flex items-center justify-between py-2 border-b border-gray-50">
                                <span>Payment</span>
                                <span className="font-medium text-text-primary">
                                    JazzCash / EasyPaisa / Card
                                </span>
                            </div>
                            <div className="flex items-center justify-between py-2">
                                <span>Cancellation</span>
                                <span className="font-medium text-text-primary">
                                    Free up to 24h
                                </span>
                            </div>
                        </div>
                        <Link
                            href={`/book?service=${service.slug}`}
                            className="flex items-center justify-center gap-2 w-full bg-primary text-white py-3 rounded-full font-bold hover:bg-primary-dark transition-all shadow-md"
                        >
                            Book Now <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                            href={`https://wa.me/923001234567?text=${encodeURIComponent(`Hi! I'd like to book a ${service.title} session.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 w-full mt-3 bg-[#25D366] text-white py-3 rounded-full font-bold hover:bg-[#1fb855] transition-all"
                        >
                            Book via WhatsApp
                        </a>
                    </div>
                </div>
            </div>

            {/* Other Services */}
            <div className="bg-white border-t border-gray-100 py-14 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-xl font-serif font-bold text-text-primary mb-6 text-center">
                        Other Services
                    </h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {services
                            .filter((s) => s.slug !== slug)
                            .slice(0, 3)
                            .map((s) => (
                                <Link
                                    key={s.slug}
                                    href={`/services/${s.slug}`}
                                    className="group p-5 rounded-xl border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all"
                                >
                                    <h3 className="font-bold text-text-primary group-hover:text-primary transition-colors mb-1">
                                        {s.title}
                                    </h3>
                                    <p className="text-xs text-text-muted mb-2">
                                        From PKR {s.price.toLocaleString()}
                                    </p>
                                    <span className="text-xs text-primary font-medium flex items-center gap-1">
                                        Learn More{" "}
                                        <ArrowRight className="w-3 h-3" />
                                    </span>
                                </Link>
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
