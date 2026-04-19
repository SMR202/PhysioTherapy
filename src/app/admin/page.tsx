"use client";

import { useState } from "react";
import {
    Calendar,
    Users,
    FileText,
    Star,
    LogOut,
    CheckCircle,
    XCircle,
    Clock,
    TrendingUp,
    CreditCard,
    Eye,
} from "lucide-react";

const ADMIN_PASSWORD =
    process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "physioreach2025";

type Tab = "dashboard" | "bookings" | "applications" | "reviews" | "blog";

const mockBookings = [
    {
        id: "BK-001",
        patient: "Ahmed Khan",
        service: "Home Rehabilitation",
        date: "2025-01-15",
        time: "10:00 AM",
        city: "Lahore",
        status: "confirmed",
        payment: "JazzCash",
    },
    {
        id: "BK-002",
        patient: "Fatima Noor",
        service: "Chronic Pain",
        date: "2025-01-16",
        time: "02:00 PM",
        city: "Karachi",
        status: "pending",
        payment: "EasyPaisa",
    },
    {
        id: "BK-003",
        patient: "Usman Ali",
        service: "Sports Injury",
        date: "2025-01-17",
        time: "11:00 AM",
        city: "Islamabad",
        status: "completed",
        payment: "Card",
    },
    {
        id: "BK-004",
        patient: "Sara Qureshi",
        service: "Workplace Ergonomics",
        date: "2025-01-18",
        time: "03:00 PM",
        city: "Multan",
        status: "confirmed",
        payment: "Cash",
    },
];

const mockApplications = [
    {
        id: "APP-001",
        name: "Dr. Hamza Raza",
        email: "hamza@example.com",
        phone: "0300-1234567",
        city: "Lahore",
        qualifications: "DPT",
        experience: 5,
        status: "pending",
        date: "2025-01-10",
    },
    {
        id: "APP-002",
        name: "Dr. Amina Shah",
        email: "amina@example.com",
        phone: "0321-9876543",
        city: "Karachi",
        qualifications: "MS Physical Therapy",
        experience: 8,
        status: "pending",
        date: "2025-01-12",
    },
    {
        id: "APP-003",
        name: "Dr. Faisal Malik",
        email: "faisal@example.com",
        phone: "0333-5556677",
        city: "Islamabad",
        qualifications: "DPT, CSCS",
        experience: 3,
        status: "approved",
        date: "2025-01-08",
    },
];

const mockReviews = [
    {
        id: "REV-001",
        name: "Bilal Ahmed",
        rating: 5,
        service: "Sports Injury Recovery",
        text: "Tore my ACL playing football. The recovery was tough but the therapist made it manageable.",
        status: "approved",
        date: "2025-01-10",
    },
    {
        id: "REV-002",
        name: "Nadia Tariq",
        rating: 4,
        service: "Home Rehabilitation",
        text: "Great experience overall. Booking was easy and the therapist was on time.",
        status: "pending",
        date: "2025-01-12",
    },
];

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState("");
    const [loginError, setLoginError] = useState("");
    const [activeTab, setActiveTab] = useState<Tab>("dashboard");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            setLoginError("");
        } else {
            setLoginError("Invalid password");
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
                <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm">
                    <div className="text-center mb-6">
                        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-3">
                            <span className="text-white font-bold text-xl">
                                P
                            </span>
                        </div>
                        <h1 className="text-xl font-serif font-bold text-text-primary">
                            Admin Panel
                        </h1>
                        <p className="text-sm text-text-muted">
                            PhysioReach Dashboard
                        </p>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter admin password"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-primary"
                        />
                        {loginError && (
                            <p className="text-red-500 text-sm">{loginError}</p>
                        )}
                        <button
                            type="submit"
                            className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition-all"
                        >
                            Login
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    const stats = [
        {
            label: "Total Bookings",
            value: "47",
            icon: Calendar,
            change: "+12 this week",
            color: "text-primary",
        },
        {
            label: "Active Therapists",
            value: "12",
            icon: Users,
            change: "+3 pending",
            color: "text-accent",
        },
        {
            label: "Revenue (PKR)",
            value: "142,500",
            icon: CreditCard,
            change: "+23%",
            color: "text-secondary",
        },
        {
            label: "Avg Rating",
            value: "4.9",
            icon: Star,
            change: "Based on 200+ reviews",
            color: "text-yellow-500",
        },
    ];

    const statusBadge = (status: string) => {
        const colors: Record<string, string> = {
            confirmed: "bg-green-50 text-green-700",
            pending: "bg-yellow-50 text-yellow-700",
            completed: "bg-blue-50 text-blue-700",
            cancelled: "bg-red-50 text-red-700",
            approved: "bg-green-50 text-green-700",
        };
        return (
            <span
                className={`text-xs font-medium px-2 py-1 rounded-full ${colors[status] || "bg-gray-50 text-gray-600"}`}
            >
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sidebar */}
            <div className="flex">
                <aside className="w-56 bg-white border-r border-gray-100 min-h-screen p-4 hidden md:block">
                    <div className="flex items-center gap-2 mb-8">
                        <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold">P</span>
                        </div>
                        <span className="text-sm font-serif font-bold text-text-primary">
                            PhysioReach{" "}
                            <span className="text-xs text-text-muted font-normal">
                                Admin
                            </span>
                        </span>
                    </div>
                    <nav className="space-y-1">
                        {[
                            {
                                id: "dashboard" as Tab,
                                label: "Dashboard",
                                icon: TrendingUp,
                            },
                            {
                                id: "bookings" as Tab,
                                label: "Bookings",
                                icon: Calendar,
                            },
                            {
                                id: "applications" as Tab,
                                label: "Applications",
                                icon: Users,
                            },
                            {
                                id: "reviews" as Tab,
                                label: "Reviews",
                                icon: Star,
                            },
                            {
                                id: "blog" as Tab,
                                label: "Blog Posts",
                                icon: FileText,
                            },
                        ].map((item) => {
                            const Icon = item.icon;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                                        activeTab === item.id
                                            ? "bg-primary/5 text-primary font-medium"
                                            : "text-text-muted hover:text-text-primary hover:bg-gray-50"
                                    }`}
                                >
                                    <Icon className="w-4 h-4" /> {item.label}
                                </button>
                            );
                        })}
                    </nav>
                    <button
                        onClick={() => setIsAuthenticated(false)}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-500 hover:bg-red-50 mt-8 transition-all"
                    >
                        <LogOut className="w-4 h-4" /> Logout
                    </button>
                </aside>

                {/* Content */}
                <main className="flex-1 p-4 sm:p-6 md:p-8">
                    {/* Mobile tabs */}
                    <div className="flex gap-2 mb-6 overflow-x-auto md:hidden pb-2">
                        {(
                            [
                                "dashboard",
                                "bookings",
                                "applications",
                                "reviews",
                                "blog",
                            ] as Tab[]
                        ).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${
                                    activeTab === tab
                                        ? "bg-primary text-white"
                                        : "bg-white text-text-muted border border-gray-200"
                                }`}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Dashboard */}
                    {activeTab === "dashboard" && (
                        <div>
                            <h1 className="text-2xl font-serif font-bold text-text-primary mb-6">
                                Dashboard
                            </h1>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                                {stats.map((stat) => {
                                    const Icon = stat.icon;
                                    return (
                                        <div
                                            key={stat.label}
                                            className="bg-white rounded-xl p-5 border border-gray-100"
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-sm text-text-muted">
                                                    {stat.label}
                                                </span>
                                                <Icon
                                                    className={`w-5 h-5 ${stat.color}`}
                                                />
                                            </div>
                                            <p className="text-2xl font-bold text-text-primary">
                                                {stat.value}
                                            </p>
                                            <p className="text-xs text-text-muted mt-1">
                                                {stat.change}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="bg-white rounded-xl border border-gray-100 p-5">
                                <h2 className="font-bold text-text-primary mb-4">
                                    Recent Bookings
                                </h2>
                                <div className="space-y-3">
                                    {mockBookings.slice(0, 3).map((b) => (
                                        <div
                                            key={b.id}
                                            className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"
                                        >
                                            <div>
                                                <p className="font-medium text-text-primary text-sm">
                                                    {b.patient}
                                                </p>
                                                <p className="text-xs text-text-muted">
                                                    {b.service} · {b.city}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm text-text-primary">
                                                    {b.date}
                                                </p>
                                                {statusBadge(b.status)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Bookings */}
                    {activeTab === "bookings" && (
                        <div>
                            <h1 className="text-2xl font-serif font-bold text-text-primary mb-6">
                                Bookings
                            </h1>
                            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="text-left p-3 text-text-muted font-medium">
                                                    ID
                                                </th>
                                                <th className="text-left p-3 text-text-muted font-medium">
                                                    Patient
                                                </th>
                                                <th className="text-left p-3 text-text-muted font-medium">
                                                    Service
                                                </th>
                                                <th className="text-left p-3 text-text-muted font-medium">
                                                    Date
                                                </th>
                                                <th className="text-left p-3 text-text-muted font-medium">
                                                    City
                                                </th>
                                                <th className="text-left p-3 text-text-muted font-medium">
                                                    Payment
                                                </th>
                                                <th className="text-left p-3 text-text-muted font-medium">
                                                    Status
                                                </th>
                                                <th className="text-left p-3 text-text-muted font-medium">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {mockBookings.map((b) => (
                                                <tr
                                                    key={b.id}
                                                    className="border-t border-gray-50 hover:bg-gray-50/50"
                                                >
                                                    <td className="p-3 text-text-muted text-xs">
                                                        {b.id}
                                                    </td>
                                                    <td className="p-3 font-medium text-text-primary">
                                                        {b.patient}
                                                    </td>
                                                    <td className="p-3 text-text-secondary">
                                                        {b.service}
                                                    </td>
                                                    <td className="p-3 text-text-secondary">
                                                        {b.date} {b.time}
                                                    </td>
                                                    <td className="p-3 text-text-secondary">
                                                        {b.city}
                                                    </td>
                                                    <td className="p-3 text-text-secondary">
                                                        {b.payment}
                                                    </td>
                                                    <td className="p-3">
                                                        {statusBadge(b.status)}
                                                    </td>
                                                    <td className="p-3">
                                                        <button className="text-primary hover:text-primary-dark">
                                                            <Eye className="w-4 h-4" />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Applications */}
                    {activeTab === "applications" && (
                        <div>
                            <h1 className="text-2xl font-serif font-bold text-text-primary mb-6">
                                Therapist Applications
                            </h1>
                            <div className="space-y-4">
                                {mockApplications.map((app) => (
                                    <div
                                        key={app.id}
                                        className="bg-white rounded-xl border border-gray-100 p-5"
                                    >
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <h3 className="font-bold text-text-primary">
                                                    {app.name}
                                                </h3>
                                                <p className="text-sm text-text-muted">
                                                    {app.city} ·{" "}
                                                    {app.qualifications} ·{" "}
                                                    {app.experience} years
                                                    experience
                                                </p>
                                                <p className="text-xs text-text-muted mt-1">
                                                    {app.email} · {app.phone}
                                                </p>
                                            </div>
                                            {statusBadge(app.status)}
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-text-muted mb-3">
                                            <Clock className="w-3 h-3" />{" "}
                                            Applied on {app.date}
                                        </div>
                                        {app.status === "pending" && (
                                            <div className="flex gap-2">
                                                <button className="flex items-center gap-1 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-medium hover:bg-green-100 transition-all">
                                                    <CheckCircle className="w-3 h-3" />{" "}
                                                    Approve
                                                </button>
                                                <button className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-xs font-medium hover:bg-red-100 transition-all">
                                                    <XCircle className="w-3 h-3" />{" "}
                                                    Reject
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Reviews */}
                    {activeTab === "reviews" && (
                        <div>
                            <h1 className="text-2xl font-serif font-bold text-text-primary mb-6">
                                Reviews
                            </h1>
                            <div className="space-y-4">
                                {mockReviews.map((rev) => (
                                    <div
                                        key={rev.id}
                                        className="bg-white rounded-xl border border-gray-100 p-5"
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <div>
                                                <h3 className="font-bold text-text-primary">
                                                    {rev.name}
                                                </h3>
                                                <div className="flex gap-0.5 my-1">
                                                    {[...Array(5)].map(
                                                        (_, i) => (
                                                            <Star
                                                                key={i}
                                                                className={`w-3 h-3 ${i < rev.rating ? "fill-secondary text-secondary" : "text-gray-200"}`}
                                                            />
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                            {statusBadge(rev.status)}
                                        </div>
                                        <p className="text-sm text-text-secondary mb-3">
                                            {rev.text}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-text-muted">
                                                {rev.service} · {rev.date}
                                            </span>
                                            {rev.status === "pending" && (
                                                <div className="flex gap-2">
                                                    <button className="flex items-center gap-1 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-medium hover:bg-green-100 transition-all">
                                                        <CheckCircle className="w-3 h-3" />{" "}
                                                        Approve
                                                    </button>
                                                    <button className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-xs font-medium hover:bg-red-100 transition-all">
                                                        <XCircle className="w-3 h-3" />{" "}
                                                        Remove
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Blog Management */}
                    {activeTab === "blog" && (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h1 className="text-2xl font-serif font-bold text-text-primary">
                                    Blog Posts
                                </h1>
                                <button className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-primary-dark transition-all">
                                    + New Post
                                </button>
                            </div>
                            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="text-left p-3 text-text-muted font-medium">
                                                    Title
                                                </th>
                                                <th className="text-left p-3 text-text-muted font-medium">
                                                    Category
                                                </th>
                                                <th className="text-left p-3 text-text-muted font-medium">
                                                    Date
                                                </th>
                                                <th className="text-left p-3 text-text-muted font-medium">
                                                    Status
                                                </th>
                                                <th className="text-left p-3 text-text-muted font-medium">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {[
                                                {
                                                    title: "5 Simple Exercises for Lower Back Pain",
                                                    category: "Pain Management",
                                                    date: "2025-01-12",
                                                    status: "published",
                                                },
                                                {
                                                    title: "Why Home Physiotherapy Is the Future",
                                                    category: "Home Care",
                                                    date: "2025-01-08",
                                                    status: "published",
                                                },
                                                {
                                                    title: "10 Tips for Post-Surgery Recovery",
                                                    category: "Recovery",
                                                    date: "2025-01-03",
                                                    status: "published",
                                                },
                                                {
                                                    title: "Desk Ergonomics Guide for Pakistan",
                                                    category: "Ergonomics",
                                                    date: "2024-12-28",
                                                    status: "draft",
                                                },
                                            ].map((post, i) => (
                                                <tr
                                                    key={i}
                                                    className="border-t border-gray-50 hover:bg-gray-50/50"
                                                >
                                                    <td className="p-3 font-medium text-text-primary">
                                                        {post.title}
                                                    </td>
                                                    <td className="p-3 text-text-secondary">
                                                        {post.category}
                                                    </td>
                                                    <td className="p-3 text-text-secondary">
                                                        {post.date}
                                                    </td>
                                                    <td className="p-3">
                                                        {statusBadge(
                                                            post.status,
                                                        )}
                                                    </td>
                                                    <td className="p-3">
                                                        <button className="text-primary hover:text-primary-dark text-xs font-medium">
                                                            Edit
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
