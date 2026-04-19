import Link from "next/link";
import { Metadata } from "next";
import { Calendar, Clock, ArrowRight, Search } from "lucide-react";

export const metadata: Metadata = {
    title: "Blog — PhysioReach | Physiotherapy Tips & Insights",
    description:
        "Expert articles on physiotherapy, injury prevention, pain management, and healthy living from PhysioReach Pakistan.",
};

const posts = [
    {
        slug: "5-exercises-for-lower-back-pain",
        title: "5 Simple Exercises to Relieve Lower Back Pain at Home",
        excerpt:
            "Lower back pain affects millions of Pakistanis. Learn 5 evidence-based exercises you can do at home to reduce pain and improve mobility.",
        category: "Pain Management",
        date: "2025-01-12",
        readTime: "5 min read",
        image: null,
    },
    {
        slug: "benefits-of-home-physiotherapy",
        title: "Why Home Physiotherapy Is the Future of Recovery",
        excerpt:
            "Discover why more patients are choosing home-based physiotherapy over clinic visits — and how it leads to better recovery outcomes.",
        category: "Home Care",
        date: "2025-01-08",
        readTime: "4 min read",
        image: null,
    },
    {
        slug: "post-surgery-recovery-tips",
        title: "10 Tips for a Faster Post-Surgery Recovery",
        excerpt:
            "Had surgery recently? Follow these expert-backed tips to speed up your recovery and get back to your daily life sooner.",
        category: "Recovery",
        date: "2025-01-03",
        readTime: "6 min read",
        image: null,
    },
    {
        slug: "desk-ergonomics-guide-pakistan",
        title: "The Complete Desk Ergonomics Guide for Pakistani Professionals",
        excerpt:
            "Working from a desk all day? Here's how to set up your workspace to prevent neck pain, back pain, and repetitive strain injuries.",
        category: "Ergonomics",
        date: "2024-12-28",
        readTime: "7 min read",
        image: null,
    },
    {
        slug: "when-to-see-a-physiotherapist",
        title: "When Should You See a Physiotherapist? 8 Warning Signs",
        excerpt:
            "Many people wait too long before seeking physiotherapy. Learn the 8 signs that indicate you should book a session immediately.",
        category: "General Health",
        date: "2024-12-22",
        readTime: "4 min read",
        image: null,
    },
    {
        slug: "cricket-injuries-prevention",
        title: "Common Cricket Injuries and How to Prevent Them",
        excerpt:
            "Cricket is Pakistan's favorite sport, but injuries are common. Learn how to prevent the most frequent cricket-related injuries.",
        category: "Sports",
        date: "2024-12-18",
        readTime: "5 min read",
        image: null,
    },
];

const categories = [
    "All",
    "Pain Management",
    "Home Care",
    "Recovery",
    "Ergonomics",
    "General Health",
    "Sports",
];

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-background">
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
            <div className="bg-primary text-white py-14 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-3">
                        PhysioReach Blog
                    </h1>
                    <p className="text-white/70 mb-6 max-w-xl mx-auto">
                        Expert tips, recovery guides, and the latest in
                        physiotherapy from our team of professionals.
                    </p>
                    <div className="max-w-md mx-auto relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                        <input
                            type="text"
                            placeholder="Search articles..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-full text-white placeholder:text-white/40 outline-none focus:bg-white/20"
                        />
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="max-w-6xl mx-auto px-4 py-6">
                <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <span
                            key={cat}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-all ${
                                cat === "All"
                                    ? "bg-primary text-white border-primary"
                                    : "bg-white text-text-secondary border-gray-200 hover:border-primary/30"
                            }`}
                        >
                            {cat}
                        </span>
                    ))}
                </div>
            </div>

            {/* Posts Grid */}
            <div className="max-w-6xl mx-auto px-4 pb-16">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <Link
                            key={post.slug}
                            href={`/blog/${post.slug}`}
                            className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all"
                        >
                            <div className="h-40 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                                <span className="text-4xl opacity-30">📖</span>
                            </div>
                            <div className="p-5">
                                <span className="text-xs font-medium text-primary bg-primary/5 px-2 py-0.5 rounded-full">
                                    {post.category}
                                </span>
                                <h2 className="font-bold text-text-primary mt-2 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                                <p className="text-sm text-text-secondary line-clamp-2 mb-3">
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center justify-between text-xs text-text-muted">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" />
                                        {new Date(post.date).toLocaleDateString(
                                            "en-PK",
                                            {
                                                month: "short",
                                                day: "numeric",
                                                year: "numeric",
                                            },
                                        )}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-3 h-3" />{" "}
                                        {post.readTime}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-12 px-4 text-center">
                <h2 className="text-2xl font-serif font-bold mb-2">
                    Need Professional Help?
                </h2>
                <p className="text-white/70 mb-6">
                    Reading about it is great, but nothing beats personalized
                    expert care.
                </p>
                <Link
                    href="/book"
                    className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-gray-50 transition-all"
                >
                    Book a Consultation <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </div>
    );
}
