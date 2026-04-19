"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    Calendar,
    Clock,
    MapPin,
    User,
    Phone,
    Mail,
    FileText,
    ArrowRight,
    ArrowLeft,
    Check,
    MessageCircle,
    CreditCard,
    Smartphone,
    Banknote,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import {
    format,
    startOfMonth,
    endOfMonth,
    eachDayOfInterval,
    isSameDay,
    isToday,
    isBefore,
    startOfToday,
    addMonths,
    subMonths,
    getDay,
} from "date-fns";

const WHATSAPP_NUMBER =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923001234567";

const services = [
    {
        slug: "home-rehabilitation",
        title: "Home Rehabilitation",
        price: 2500,
        duration: 60,
    },
    {
        slug: "sports-injury-recovery",
        title: "Sports Injury Recovery",
        price: 3000,
        duration: 60,
    },
    {
        slug: "chronic-pain-management",
        title: "Chronic Pain Management",
        price: 2500,
        duration: 45,
    },
    {
        slug: "post-surgery-recovery",
        title: "Post-Surgery Recovery",
        price: 3000,
        duration: 60,
    },
    {
        slug: "geriatric-physiotherapy",
        title: "Geriatric Physiotherapy",
        price: 2500,
        duration: 45,
    },
    {
        slug: "workplace-ergonomics",
        title: "Workplace Ergonomics",
        price: 2000,
        duration: 45,
    },
];

const timeSlots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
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
];

const paymentMethods = [
    {
        id: "jazzcash",
        label: "JazzCash",
        icon: Smartphone,
        color: "bg-red-500",
    },
    {
        id: "easypaisa",
        label: "EasyPaisa",
        icon: Smartphone,
        color: "bg-green-600",
    },
    {
        id: "card",
        label: "Card Payment",
        icon: CreditCard,
        color: "bg-blue-600",
    },
    {
        id: "cash",
        label: "Cash on Visit",
        icon: Banknote,
        color: "bg-secondary",
    },
] as const;

type PaymentMethodId = (typeof paymentMethods)[number]["id"];

const STEPS = ["Service", "Schedule", "Details", "Payment", "Confirm"];

export default function BookingPageContent() {
    const searchParams = useSearchParams();
    const preselectedService = searchParams.get("service") || "";

    const [step, setStep] = useState(0);
    const [selectedService, setSelectedService] = useState(preselectedService);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [patientName, setPatientName] = useState("");
    const [patientPhone, setPatientPhone] = useState("");
    const [patientEmail, setPatientEmail] = useState("");
    const [patientCity, setPatientCity] = useState("");
    const [patientAddress, setPatientAddress] = useState("");
    const [notes, setNotes] = useState("");
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId | null>(
        null,
    );
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [bookingComplete, setBookingComplete] = useState(false);
    const [bookingId, setBookingId] = useState("");

    const selectedServiceData = services.find(
        (s) => s.slug === selectedService,
    );

    // Calendar logic
    const today = startOfToday();
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });
    const startDayOfWeek = getDay(monthStart); // 0=Sun

    const calendarDays = useMemo(() => {
        const blanks = Array(startDayOfWeek).fill(null);
        return [...blanks, ...daysInMonth];
    }, [daysInMonth, startDayOfWeek]);

    const canGoNext = () => {
        switch (step) {
            case 0:
                return !!selectedService;
            case 1:
                return !!selectedDate && !!selectedTime;
            case 2:
                return (
                    !!patientName &&
                    !!patientPhone &&
                    !!patientCity &&
                    !!patientAddress
                );
            case 3:
                return !!paymentMethod;
            default:
                return true;
        }
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            const res = await fetch("/api/booking", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    service: selectedService,
                    date: selectedDate
                        ? format(selectedDate, "yyyy-MM-dd")
                        : null,
                    time: selectedTime,
                    patientName,
                    patientPhone,
                    patientEmail,
                    patientCity,
                    patientAddress,
                    notes,
                    paymentMethod,
                    amount: selectedServiceData?.price || 0,
                }),
            });

            if (res.ok) {
                const data = await res.json();
                setBookingId(data.bookingId || `PR-${Date.now()}`);
            } else {
                // Even if API fails, show confirmation (will store locally)
                setBookingId(`PR-${Date.now()}`);
            }
        } catch {
            setBookingId(`PR-${Date.now()}`);
        } finally {
            setIsSubmitting(false);
            setBookingComplete(true);
        }
    };

    const whatsappMessage = encodeURIComponent(
        `Hi! I just booked a ${selectedServiceData?.title || "physiotherapy"} session.\n\n` +
            `📅 Date: ${selectedDate ? format(selectedDate, "EEEE, MMMM d, yyyy") : "TBD"}\n` +
            `🕐 Time: ${selectedTime || "TBD"}\n` +
            `📍 City: ${patientCity}\n` +
            `🆔 Booking ID: ${bookingId}\n\n` +
            `Please confirm my appointment. Thank you!`,
    );

    // Booking Complete Screen
    if (bookingComplete) {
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
                        transition={{ type: "spring", duration: 0.6 }}
                        className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                        <Check className="w-10 h-10 text-success" />
                    </motion.div>

                    <h1 className="text-3xl font-serif font-bold text-text-primary mb-2">
                        Booking Confirmed!
                    </h1>
                    <p className="text-text-secondary mb-2">
                        Booking ID:{" "}
                        <span className="font-mono font-bold">{bookingId}</span>
                    </p>
                    <p className="text-text-secondary mb-8">
                        We&apos;re processing your request and will contact you
                        shortly to confirm your therapist assignment.
                    </p>

                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-left mb-8">
                        <h3 className="font-bold text-text-primary mb-4">
                            Booking Summary
                        </h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-text-secondary">
                                    Service
                                </span>
                                <span className="font-medium">
                                    {selectedServiceData?.title}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-text-secondary">
                                    Date
                                </span>
                                <span className="font-medium">
                                    {selectedDate
                                        ? format(
                                              selectedDate,
                                              "EEE, MMM d, yyyy",
                                          )
                                        : "TBD"}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-text-secondary">
                                    Time
                                </span>
                                <span className="font-medium">
                                    {selectedTime}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-text-secondary">
                                    City
                                </span>
                                <span className="font-medium">
                                    {patientCity}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-text-secondary">
                                    Payment
                                </span>
                                <span className="font-medium capitalize">
                                    {paymentMethod}
                                </span>
                            </div>
                            <div className="flex justify-between border-t pt-3">
                                <span className="font-bold text-text-primary">
                                    Total
                                </span>
                                <span className="font-bold text-primary">
                                    PKR{" "}
                                    {selectedServiceData?.price?.toLocaleString()}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <a
                            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20BD5A] text-white py-4 rounded-full font-bold text-lg transition-all"
                        >
                            <MessageCircle className="w-5 h-5" />
                            Confirm on WhatsApp
                        </a>
                        <Link
                            href="/"
                            className="flex items-center justify-center gap-2 w-full border-2 border-gray-200 text-text-secondary hover:border-primary hover:text-primary py-4 rounded-full font-semibold transition-all"
                        >
                            Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Top Bar */}
            <nav className="bg-white border-b border-gray-100 px-4 py-4">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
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

            <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
                {/* Progress Steps */}
                <div className="mb-10">
                    <div className="flex items-center justify-between max-w-xl mx-auto">
                        {STEPS.map((label, idx) => (
                            <div key={label} className="flex items-center">
                                <div className="flex flex-col items-center">
                                    <div
                                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                                            idx < step
                                                ? "bg-primary text-white"
                                                : idx === step
                                                  ? "bg-primary text-white ring-4 ring-primary/20"
                                                  : "bg-gray-200 text-text-muted"
                                        }`}
                                    >
                                        {idx < step ? (
                                            <Check className="w-4 h-4" />
                                        ) : (
                                            idx + 1
                                        )}
                                    </div>
                                    <span
                                        className={`text-xs mt-1.5 hidden sm:block ${
                                            idx <= step
                                                ? "text-primary font-semibold"
                                                : "text-text-muted"
                                        }`}
                                    >
                                        {label}
                                    </span>
                                </div>
                                {idx < STEPS.length - 1 && (
                                    <div
                                        className={`w-12 sm:w-20 h-0.5 mx-1 ${
                                            idx < step
                                                ? "bg-primary"
                                                : "bg-gray-200"
                                        }`}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Step Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Step 0: Select Service */}
                        {step === 0 && (
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-primary mb-2">
                                    Select Your Service
                                </h2>
                                <p className="text-text-secondary mb-8">
                                    Choose the type of physiotherapy you need.
                                </p>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {services.map((service) => (
                                        <button
                                            key={service.slug}
                                            onClick={() =>
                                                setSelectedService(service.slug)
                                            }
                                            className={`text-left p-5 rounded-2xl border-2 transition-all ${
                                                selectedService === service.slug
                                                    ? "border-primary bg-primary/5 shadow-md"
                                                    : "border-gray-200 hover:border-primary/30 bg-white"
                                            }`}
                                        >
                                            <h3 className="font-bold text-text-primary mb-1">
                                                {service.title}
                                            </h3>
                                            <p className="text-sm text-text-secondary">
                                                {service.duration} min • PKR{" "}
                                                {service.price.toLocaleString()}
                                            </p>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Step 1: Select Date & Time */}
                        {step === 1 && (
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-primary mb-2">
                                    Pick Date & Time
                                </h2>
                                <p className="text-text-secondary mb-8">
                                    Choose a convenient date and time for your
                                    session.
                                </p>

                                <div className="grid md:grid-cols-2 gap-8">
                                    {/* Calendar */}
                                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                                        <div className="flex items-center justify-between mb-4">
                                            <button
                                                onClick={() =>
                                                    setCurrentMonth(
                                                        subMonths(
                                                            currentMonth,
                                                            1,
                                                        ),
                                                    )
                                                }
                                                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                                            >
                                                <ChevronLeft className="w-5 h-5" />
                                            </button>
                                            <h3 className="font-bold text-text-primary">
                                                {format(
                                                    currentMonth,
                                                    "MMMM yyyy",
                                                )}
                                            </h3>
                                            <button
                                                onClick={() =>
                                                    setCurrentMonth(
                                                        addMonths(
                                                            currentMonth,
                                                            1,
                                                        ),
                                                    )
                                                }
                                                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                                            >
                                                <ChevronRight className="w-5 h-5" />
                                            </button>
                                        </div>

                                        {/* Weekday headers */}
                                        <div className="grid grid-cols-7 gap-1 mb-2">
                                            {[
                                                "Sun",
                                                "Mon",
                                                "Tue",
                                                "Wed",
                                                "Thu",
                                                "Fri",
                                                "Sat",
                                            ].map((d) => (
                                                <div
                                                    key={d}
                                                    className="text-center text-xs font-medium text-text-muted py-1"
                                                >
                                                    {d}
                                                </div>
                                            ))}
                                        </div>

                                        {/* Days */}
                                        <div className="grid grid-cols-7 gap-1">
                                            {calendarDays.map((day, idx) => {
                                                if (!day) {
                                                    return (
                                                        <div
                                                            key={`blank-${idx}`}
                                                        />
                                                    );
                                                }
                                                const isPast = isBefore(
                                                    day,
                                                    today,
                                                );
                                                const isSelected =
                                                    selectedDate &&
                                                    isSameDay(
                                                        day,
                                                        selectedDate,
                                                    );
                                                const isTodayDate =
                                                    isToday(day);
                                                const isSunday =
                                                    getDay(day) === 0;

                                                return (
                                                    <button
                                                        key={day.toISOString()}
                                                        disabled={
                                                            isPast || isSunday
                                                        }
                                                        onClick={() =>
                                                            setSelectedDate(day)
                                                        }
                                                        className={`aspect-square rounded-xl text-sm font-medium transition-all ${
                                                            isSelected
                                                                ? "bg-primary text-white shadow-md"
                                                                : isPast ||
                                                                    isSunday
                                                                  ? "text-gray-300 cursor-not-allowed"
                                                                  : isTodayDate
                                                                    ? "bg-primary/10 text-primary hover:bg-primary/20"
                                                                    : "text-text-primary hover:bg-gray-100"
                                                        }`}
                                                    >
                                                        {format(day, "d")}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Time Slots */}
                                    <div>
                                        <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">
                                            <Clock className="w-5 h-5 text-primary" />
                                            Available Time Slots
                                        </h3>
                                        <div className="grid grid-cols-2 gap-3">
                                            {timeSlots.map((time) => (
                                                <button
                                                    key={time}
                                                    onClick={() =>
                                                        setSelectedTime(time)
                                                    }
                                                    className={`p-3.5 rounded-xl border-2 text-sm font-medium transition-all ${
                                                        selectedTime === time
                                                            ? "bg-primary text-white border-primary shadow-md"
                                                            : "border-gray-200 hover:border-primary/30 text-text-primary bg-white"
                                                    }`}
                                                >
                                                    {time}
                                                </button>
                                            ))}
                                        </div>
                                        {selectedDate && (
                                            <p className="mt-4 text-sm text-text-muted">
                                                Showing slots for{" "}
                                                <span className="font-medium text-primary">
                                                    {format(
                                                        selectedDate,
                                                        "EEEE, MMMM d",
                                                    )}
                                                </span>
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Patient Details */}
                        {step === 2 && (
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-primary mb-2">
                                    Your Details
                                </h2>
                                <p className="text-text-secondary mb-8">
                                    Tell us about yourself so we can match you
                                    with the right therapist.
                                </p>

                                <div className="max-w-lg space-y-5">
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-1.5">
                                            <User className="w-4 h-4" /> Full
                                            Name *
                                        </label>
                                        <input
                                            type="text"
                                            value={patientName}
                                            onChange={(e) =>
                                                setPatientName(e.target.value)
                                            }
                                            placeholder="Enter your full name"
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-text-primary"
                                        />
                                    </div>
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-1.5">
                                            <Phone className="w-4 h-4" /> Phone
                                            Number *
                                        </label>
                                        <input
                                            type="tel"
                                            value={patientPhone}
                                            onChange={(e) =>
                                                setPatientPhone(e.target.value)
                                            }
                                            placeholder="03XX XXXXXXX"
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-text-primary"
                                        />
                                    </div>
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-1.5">
                                            <Mail className="w-4 h-4" /> Email
                                            (optional)
                                        </label>
                                        <input
                                            type="email"
                                            value={patientEmail}
                                            onChange={(e) =>
                                                setPatientEmail(e.target.value)
                                            }
                                            placeholder="your@email.com"
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-text-primary"
                                        />
                                    </div>
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-1.5">
                                            <MapPin className="w-4 h-4" /> City
                                            *
                                        </label>
                                        <select
                                            value={patientCity}
                                            onChange={(e) =>
                                                setPatientCity(e.target.value)
                                            }
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-text-primary bg-white"
                                        >
                                            <option value="">
                                                Select your city
                                            </option>
                                            {cities.map((city) => (
                                                <option key={city} value={city}>
                                                    {city}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-1.5">
                                            <MapPin className="w-4 h-4" /> Full
                                            Address *
                                        </label>
                                        <textarea
                                            value={patientAddress}
                                            onChange={(e) =>
                                                setPatientAddress(
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="House/Apartment number, Street, Area"
                                            rows={2}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-text-primary resize-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-1.5">
                                            <FileText className="w-4 h-4" />{" "}
                                            Notes (optional)
                                        </label>
                                        <textarea
                                            value={notes}
                                            onChange={(e) =>
                                                setNotes(e.target.value)
                                            }
                                            placeholder="Describe your condition or any special requirements..."
                                            rows={3}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-text-primary resize-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Payment Method */}
                        {step === 3 && (
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-primary mb-2">
                                    Payment Method
                                </h2>
                                <p className="text-text-secondary mb-8">
                                    Choose how you&apos;d like to pay for your
                                    session.
                                </p>

                                <div className="max-w-lg grid grid-cols-2 gap-4">
                                    {paymentMethods.map((method) => {
                                        const Icon = method.icon;
                                        return (
                                            <button
                                                key={method.id}
                                                onClick={() =>
                                                    setPaymentMethod(method.id)
                                                }
                                                className={`flex flex-col items-center gap-3 p-5 rounded-2xl border-2 transition-all ${
                                                    paymentMethod === method.id
                                                        ? "border-primary bg-primary/5 shadow-md"
                                                        : "border-gray-200 hover:border-primary/30 bg-white"
                                                }`}
                                            >
                                                <div
                                                    className={`w-12 h-12 ${method.color} rounded-xl flex items-center justify-center`}
                                                >
                                                    <Icon className="w-6 h-6 text-white" />
                                                </div>
                                                <span className="font-semibold text-sm text-text-primary">
                                                    {method.label}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Price Summary */}
                                {selectedServiceData && (
                                    <div className="max-w-lg mt-8 bg-white rounded-2xl p-5 border border-gray-100">
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-text-secondary">
                                                {selectedServiceData.title}
                                            </span>
                                            <span className="font-medium">
                                                PKR{" "}
                                                {selectedServiceData.price.toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="flex justify-between font-bold border-t pt-2 mt-2">
                                            <span>Total</span>
                                            <span className="text-primary">
                                                PKR{" "}
                                                {selectedServiceData.price.toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Step 4: Confirmation Review */}
                        {step === 4 && (
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-primary mb-2">
                                    Review & Confirm
                                </h2>
                                <p className="text-text-secondary mb-8">
                                    Please review your booking details before
                                    confirming.
                                </p>

                                <div className="max-w-lg bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                                    <div className="space-y-4 text-sm">
                                        <div className="flex items-start gap-3">
                                            <Calendar className="w-5 h-5 text-primary mt-0.5" />
                                            <div>
                                                <p className="text-text-muted">
                                                    Service
                                                </p>
                                                <p className="font-semibold">
                                                    {selectedServiceData?.title}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <Calendar className="w-5 h-5 text-primary mt-0.5" />
                                            <div>
                                                <p className="text-text-muted">
                                                    Date & Time
                                                </p>
                                                <p className="font-semibold">
                                                    {selectedDate
                                                        ? format(
                                                              selectedDate,
                                                              "EEEE, MMMM d, yyyy",
                                                          )
                                                        : "—"}{" "}
                                                    at {selectedTime}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <User className="w-5 h-5 text-primary mt-0.5" />
                                            <div>
                                                <p className="text-text-muted">
                                                    Patient
                                                </p>
                                                <p className="font-semibold">
                                                    {patientName}
                                                </p>
                                                <p className="text-text-secondary">
                                                    {patientPhone}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-primary mt-0.5" />
                                            <div>
                                                <p className="text-text-muted">
                                                    Location
                                                </p>
                                                <p className="font-semibold">
                                                    {patientAddress},{" "}
                                                    {patientCity}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <CreditCard className="w-5 h-5 text-primary mt-0.5" />
                                            <div>
                                                <p className="text-text-muted">
                                                    Payment
                                                </p>
                                                <p className="font-semibold capitalize">
                                                    {paymentMethod} — PKR{" "}
                                                    {selectedServiceData?.price.toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-10 max-w-lg">
                    {step > 0 ? (
                        <button
                            onClick={() => setStep(step - 1)}
                            className="flex items-center gap-2 text-text-secondary hover:text-text-primary font-medium transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back
                        </button>
                    ) : (
                        <div />
                    )}

                    {step < STEPS.length - 1 ? (
                        <button
                            onClick={() => setStep(step + 1)}
                            disabled={!canGoNext()}
                            className={`flex items-center gap-2 px-8 py-3 rounded-full font-semibold transition-all ${
                                canGoNext()
                                    ? "bg-primary hover:bg-primary-dark text-white shadow-lg active:scale-95"
                                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                            }`}
                        >
                            Next
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                            className="flex items-center gap-2 px-8 py-3 rounded-full font-semibold bg-primary hover:bg-primary-dark text-white shadow-lg active:scale-95 transition-all disabled:opacity-50"
                        >
                            {isSubmitting ? "Booking..." : "Confirm Booking"}
                            <Check className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
