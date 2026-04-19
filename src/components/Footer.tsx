"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from "lucide-react";

const WHATSAPP_NUMBER = "923001234567";

const footerLinks = {
    services: [
        { label: "Home Rehabilitation", href: "/services/home-rehabilitation" },
        { label: "Sports Recovery", href: "/services/sports-injury-recovery" },
        { label: "Chronic Pain", href: "/services/chronic-pain-management" },
        { label: "Post-Surgery", href: "/services/post-surgery-recovery" },
        { label: "Geriatric Care", href: "/services/geriatric-physiotherapy" },
        { label: "Ergonomics", href: "/services/workplace-ergonomics" },
    ],
    company: [
        { label: "About Us", href: "/about" },
        { label: "Our Team", href: "/join" },
        { label: "Blog", href: "/blog" },
        { label: "Reviews", href: "/reviews" },
        { label: "Careers", href: "/join" },
    ],
    support: [
        { label: "Book Consultation", href: "/book" },
        { label: "FAQ", href: "/#faq" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Refund Policy", href: "/refund" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-text-primary text-white">
            {/* CTA Banner */}
            <div className="bg-primary">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div>
                            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                                Ready to Start Your Recovery?
                            </h3>
                            <p className="text-white/80">
                                Book your consultation today and take the first
                                step towards a pain-free life.
                            </p>
                        </div>
                        <Link
                            href="/book"
                            className="flex-shrink-0 bg-white text-primary hover:bg-secondary hover:text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 flex items-center gap-2"
                        >
                            Book Now
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                                <span className="text-white font-bold text-lg">
                                    P
                                </span>
                            </div>
                            <span className="text-xl font-serif font-bold">
                                Physio
                                <span className="text-primary">Reach</span>
                            </span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                            Expert physiotherapy care delivered to your doorstep
                            across Pakistan. Verified professionals, flexible
                            scheduling, and secure payments.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-2">
                            <a
                                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-gray-400 hover:text-[#25D366] transition-colors text-sm"
                            >
                                <MessageCircle className="w-4 h-4" />
                                WhatsApp: +92 300 1234567
                            </a>
                            <a
                                href="tel:+923001234567"
                                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                            >
                                <Phone className="w-4 h-4" />
                                +92 300 1234567
                            </a>
                            <a
                                href="mailto:info@physioreach.pk"
                                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                            >
                                <Mail className="w-4 h-4" />
                                info@physioreach.pk
                            </a>
                            <div className="flex items-center gap-2 text-gray-400 text-sm">
                                <MapPin className="w-4 h-4" />
                                Serving All Major Cities, Pakistan
                            </div>
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">
                            Services
                        </h4>
                        <ul className="space-y-2.5">
                            {footerLinks.services.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-primary text-sm transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">
                            Company
                        </h4>
                        <ul className="space-y-2.5">
                            {footerLinks.company.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-primary text-sm transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">
                            Support
                        </h4>
                        <ul className="space-y-2.5">
                            {footerLinks.support.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-primary text-sm transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                        <p>
                            © {new Date().getFullYear()} PhysioReach. All rights
                            reserved.
                        </p>
                        <div className="flex gap-6">
                            <Link
                                href="/privacy"
                                className="hover:text-gray-300 transition-colors"
                            >
                                Privacy
                            </Link>
                            <Link
                                href="/terms"
                                className="hover:text-gray-300 transition-colors"
                            >
                                Terms
                            </Link>
                            <Link
                                href="/refund"
                                className="hover:text-gray-300 transition-colors"
                            >
                                Refund Policy
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
