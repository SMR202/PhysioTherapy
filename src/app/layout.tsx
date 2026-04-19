import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
    variable: "--font-playfair",
    subsets: ["latin"],
    weight: ["400", "600", "700"],
});

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
    weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
    title: "PhysioReach — Expert Physiotherapy at Your Doorstep",
    description:
        "Book expert physiotherapy sessions at your home across Pakistan. Verified therapists, real-time scheduling, JazzCash & EasyPaisa payments. Recover faster with personalized care.",
    keywords: [
        "physiotherapy",
        "home physiotherapy",
        "Pakistan",
        "physiotherapist near me",
        "sports injury",
        "rehabilitation",
        "pain management",
        "book physiotherapist",
    ],
    openGraph: {
        title: "PhysioReach — Expert Physiotherapy at Your Doorstep",
        description:
            "Book expert physiotherapy sessions at your home across Pakistan. Verified therapists, real-time scheduling, secure payments.",
        type: "website",
        locale: "en_PK",
        siteName: "PhysioReach",
    },
    twitter: {
        card: "summary_large_image",
        title: "PhysioReach — Expert Physiotherapy at Your Doorstep",
        description:
            "Book expert physiotherapy sessions at your home across Pakistan.",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <head>
                <link
                    rel="icon"
                    href="/logo.png"
                    type="image/png"
                    sizes="32x32"
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "LocalBusiness",
                            name: "PhysioReach",
                            description:
                                "Expert home-visit physiotherapy across Pakistan. Verified therapists, flexible scheduling, secure payments.",
                            url: "https://physioreach.pk",
                            telephone: "+923001234567",
                            email: "info@physioreach.pk",
                            address: {
                                "@type": "PostalAddress",
                                addressCountry: "PK",
                                addressLocality: "Lahore",
                            },
                            areaServed: [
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
                            ],
                            priceRange: "PKR 2,000 - PKR 3,000",
                            aggregateRating: {
                                "@type": "AggregateRating",
                                ratingValue: "4.9",
                                reviewCount: "200",
                                bestRating: "5",
                            },
                            hasOfferCatalog: {
                                "@type": "OfferCatalog",
                                name: "Physiotherapy Services",
                                itemListElement: [
                                    {
                                        "@type": "Offer",
                                        itemOffered: {
                                            "@type": "Service",
                                            name: "Home Rehabilitation",
                                        },
                                        price: "2500",
                                        priceCurrency: "PKR",
                                    },
                                    {
                                        "@type": "Offer",
                                        itemOffered: {
                                            "@type": "Service",
                                            name: "Sports Injury Recovery",
                                        },
                                        price: "3000",
                                        priceCurrency: "PKR",
                                    },
                                    {
                                        "@type": "Offer",
                                        itemOffered: {
                                            "@type": "Service",
                                            name: "Chronic Pain Management",
                                        },
                                        price: "2500",
                                        priceCurrency: "PKR",
                                    },
                                    {
                                        "@type": "Offer",
                                        itemOffered: {
                                            "@type": "Service",
                                            name: "Post-Surgery Recovery",
                                        },
                                        price: "3000",
                                        priceCurrency: "PKR",
                                    },
                                    {
                                        "@type": "Offer",
                                        itemOffered: {
                                            "@type": "Service",
                                            name: "Geriatric Physiotherapy",
                                        },
                                        price: "2500",
                                        priceCurrency: "PKR",
                                    },
                                    {
                                        "@type": "Offer",
                                        itemOffered: {
                                            "@type": "Service",
                                            name: "Workplace Ergonomics",
                                        },
                                        price: "2000",
                                        priceCurrency: "PKR",
                                    },
                                ],
                            },
                            sameAs: [],
                        }),
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "FAQPage",
                            mainEntity: [
                                {
                                    "@type": "Question",
                                    name: "How does home physiotherapy work?",
                                    acceptedAnswer: {
                                        "@type": "Answer",
                                        text: "Book online, get matched with a verified therapist, and receive professional care at your home.",
                                    },
                                },
                                {
                                    "@type": "Question",
                                    name: "What cities do you serve?",
                                    acceptedAnswer: {
                                        "@type": "Answer",
                                        text: "We serve Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Sialkot, and Gujranwala.",
                                    },
                                },
                                {
                                    "@type": "Question",
                                    name: "What payment methods do you accept?",
                                    acceptedAnswer: {
                                        "@type": "Answer",
                                        text: "JazzCash, EasyPaisa, Debit/Credit Cards, and Cash on Visit.",
                                    },
                                },
                                {
                                    "@type": "Question",
                                    name: "How much does a physiotherapy session cost?",
                                    acceptedAnswer: {
                                        "@type": "Answer",
                                        text: "Sessions start from PKR 2,000. We also offer 5-session and 10-session discount packs.",
                                    },
                                },
                            ],
                        }),
                    }}
                />
            </head>
            <body
                className={`${playfair.variable} ${inter.variable} font-sans antialiased`}
            >
                {children}
            </body>
        </html>
    );
}
