"use client";

import { Calendar, Clock, MapPin, ArrowRight, Phone } from "lucide-react";
import { useState } from "react";

export default function BookingPreview() {
    const [selectedDate, setSelectedDate] = useState<number | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const availableDates = [
        { day: "Mon", date: 3 },
        { day: "Tue", date: 4 },
        { day: "Wed", date: 5 },
        { day: "Thu", date: 6 },
        { day: "Fri", date: 7 },
    ];

    const availableTimes = ["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"];

    return (
        <section
            id="booking"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white"
        >
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12 sm:mb-16">
                    <div className="inline-flex items-center gap-2 bg-sage/10 text-sage px-4 py-2 rounded-full text-sm font-medium mb-4">
                        <Calendar className="w-4 h-4" />
                        <span>Easy Booking Process</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4">
                        Book Your{" "}
                        <span className="text-sage">Free Assessment</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                        Take the first step towards better health. Schedule a
                        complimentary consultation to discuss your needs.
                    </p>
                </div>

                {/* Booking Interface */}
                <div className="bg-gradient-to-br from-cream to-white rounded-3xl shadow-2xl p-6 sm:p-10 border-2 border-sage/10">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                        {/* Left - Calendar & Time Selection */}
                        <div className="space-y-8">
                            {/* Date Selection */}
                            <div>
                                <h3 className="text-xl font-serif font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-sage" />
                                    Select a Date
                                </h3>
                                <div className="grid grid-cols-5 gap-2 sm:gap-3">
                                    {availableDates.map((dateObj) => (
                                        <button
                                            key={dateObj.date}
                                            onClick={() =>
                                                setSelectedDate(dateObj.date)
                                            }
                                            className={`p-3 sm:p-4 rounded-2xl border-2 transition-all duration-300 ${
                                                selectedDate === dateObj.date
                                                    ? "bg-sage text-white border-sage shadow-lg scale-105"
                                                    : "bg-white border-sage/20 hover:border-sage/50 text-gray-700"
                                            }`}
                                        >
                                            <div className="text-xs sm:text-sm font-medium">
                                                {dateObj.day}
                                            </div>
                                            <div className="text-lg sm:text-2xl font-bold mt-1">
                                                {dateObj.date}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Time Selection */}
                            <div>
                                <h3 className="text-xl font-serif font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-sage" />
                                    Choose Time
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    {availableTimes.map((time) => (
                                        <button
                                            key={time}
                                            onClick={() =>
                                                setSelectedTime(time)
                                            }
                                            className={`p-4 rounded-2xl border-2 transition-all duration-300 font-medium ${
                                                selectedTime === time
                                                    ? "bg-sage text-white border-sage shadow-lg"
                                                    : "bg-white border-sage/20 hover:border-sage/50 text-gray-700"
                                            }`}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right - Booking Summary & CTA */}
                        <div className="flex flex-col justify-between">
                            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-sage/10 mb-6">
                                <h3 className="text-xl font-serif font-bold text-gray-900 mb-6">
                                    Your Appointment
                                </h3>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-start gap-3">
                                        <Calendar className="w-5 h-5 text-sage mt-1 flex-shrink-0" />
                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Date
                                            </p>
                                            <p className="font-semibold text-gray-900">
                                                {selectedDate
                                                    ? `February ${selectedDate}, 2026`
                                                    : "Select a date"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Clock className="w-5 h-5 text-sage mt-1 flex-shrink-0" />
                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Time
                                            </p>
                                            <p className="font-semibold text-gray-900">
                                                {selectedTime ||
                                                    "Select a time"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <MapPin className="w-5 h-5 text-sage mt-1 flex-shrink-0" />
                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Location
                                            </p>
                                            <p className="font-semibold text-gray-900">
                                                Your Home
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-gray-200">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-gray-600">
                                            Initial Assessment
                                        </span>
                                        <span className="text-2xl font-bold text-sage">
                                            Free
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        60-minute consultation
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <button
                                    disabled={!selectedDate || !selectedTime}
                                    className={`w-full py-4 sm:py-5 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                                        selectedDate && selectedTime
                                            ? "bg-sage hover:bg-sage/90 text-white shadow-lg hover:shadow-xl active:scale-95"
                                            : "bg-gray-200 text-gray-400 cursor-not-allowed"
                                    }`}
                                >
                                    Confirm Booking
                                    <ArrowRight className="w-5 h-5" />
                                </button>

                                <a
                                    href="tel:+1234567890"
                                    className="w-full border-2 border-sage text-sage hover:bg-sage hover:text-white py-4 rounded-full font-semibold text-base transition-all duration-300 flex items-center justify-center gap-2 active:scale-95"
                                >
                                    <Phone className="w-5 h-5" />
                                    Or Call to Book
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reassurance Text */}
                <div className="mt-8 text-center">
                    <p className="text-gray-600">
                        No commitment required • Cancel anytime • Insurance
                        receipts provided
                    </p>
                </div>
            </div>
        </section>
    );
}
