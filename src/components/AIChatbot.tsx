"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface Message {
    role: "assistant" | "user";
    content: string;
}

const INITIAL_MESSAGE: Message = {
    role: "assistant",
    content:
        "Hi! 👋 I'm PhysioReach's health assistant. Tell me about your pain or condition, and I'll help you find the right treatment. How can I help you today?",
};

export default function AIChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [messageCount, setMessageCount] = useState(0);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: "user", content: input.trim() };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);
        setMessageCount((prev) => prev + 1);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: [...messages, userMessage],
                    messageCount: messageCount + 1,
                }),
            });

            if (response.ok) {
                const data = await response.json();
                setMessages((prev) => [
                    ...prev,
                    { role: "assistant", content: data.reply },
                ]);
            } else {
                // Fallback response if API is not yet configured
                const fallbackReply = getFallbackReply(
                    userMessage.content,
                    messageCount + 1,
                );
                setMessages((prev) => [
                    ...prev,
                    { role: "assistant", content: fallbackReply },
                ]);
            }
        } catch {
            // Offline fallback
            const fallbackReply = getFallbackReply(
                userMessage.content,
                messageCount + 1,
            );
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: fallbackReply },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <>
            {/* Chat Toggle Button */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        onClick={() => setIsOpen(true)}
                        className="fixed bottom-6 right-6 z-40 bg-primary hover:bg-primary-dark text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
                        aria-label="Open chat"
                    >
                        <MessageSquare className="w-6 h-6" />
                        {/* Notification dot */}
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full border-2 border-white" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-6rem)] bg-white rounded-3xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-primary px-5 py-4 flex items-center justify-between flex-shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-sm font-sans">
                                        PhysioReach Assistant
                                    </h3>
                                    <p className="text-white/70 text-xs">
                                        Online • Replies instantly
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-white/80 hover:text-white transition-colors"
                                aria-label="Close chat"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
                            {messages.map((message, index) => (
                                <div
                                    key={index}
                                    className={`flex gap-2 ${
                                        message.role === "user"
                                            ? "justify-end"
                                            : "justify-start"
                                    }`}
                                >
                                    {message.role === "assistant" && (
                                        <div className="w-7 h-7 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                            <Bot className="w-4 h-4 text-primary" />
                                        </div>
                                    )}
                                    <div
                                        className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                                            message.role === "user"
                                                ? "bg-primary text-white rounded-br-md"
                                                : "bg-white text-text-primary shadow-sm border border-gray-100 rounded-bl-md"
                                        }`}
                                    >
                                        {message.content}
                                    </div>
                                    {message.role === "user" && (
                                        <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                            <User className="w-4 h-4 text-white" />
                                        </div>
                                    )}
                                </div>
                            ))}

                            {isLoading && (
                                <div className="flex gap-2">
                                    <div className="w-7 h-7 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                        <Bot className="w-4 h-4 text-primary" />
                                    </div>
                                    <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-md shadow-sm border border-gray-100">
                                        <div className="flex gap-1">
                                            <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" />
                                            <span
                                                className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"
                                                style={{
                                                    animationDelay: "0.1s",
                                                }}
                                            />
                                            <span
                                                className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"
                                                style={{
                                                    animationDelay: "0.2s",
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Booking CTA after 2+ messages */}
                            {messageCount >= 2 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-primary/5 border border-primary/20 rounded-2xl p-3 text-center"
                                >
                                    <p className="text-xs text-text-secondary mb-2">
                                        Want professional help?
                                    </p>
                                    <Link
                                        href="/book"
                                        className="inline-block bg-primary text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-primary-dark transition-colors"
                                    >
                                        Book a Consultation →
                                    </Link>
                                </motion.div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="p-3 border-t border-gray-100 bg-white flex-shrink-0">
                            <div className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Describe your pain or condition..."
                                    className="flex-1 px-4 py-2.5 bg-gray-50 rounded-full text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all text-text-primary placeholder:text-text-muted"
                                />
                                <button
                                    onClick={sendMessage}
                                    disabled={!input.trim() || isLoading}
                                    className="w-10 h-10 bg-primary hover:bg-primary-dark disabled:bg-gray-200 text-white rounded-full flex items-center justify-center transition-colors flex-shrink-0"
                                    aria-label="Send message"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

// Rule-based fallback for when the AI API is not configured
function getFallbackReply(userMessage: string, count: number): string {
    const lower = userMessage.toLowerCase();

    // Condition-specific responses
    if (
        lower.includes("back") ||
        lower.includes("spine") ||
        lower.includes("lumbar")
    ) {
        return "Back pain is one of the most common conditions we treat. Our therapists use manual therapy, targeted exercises, and posture correction techniques. A professional assessment can identify the exact cause and create a personalized treatment plan. Would you like to book a consultation?";
    }
    if (
        lower.includes("knee") ||
        lower.includes("leg") ||
        lower.includes("joint")
    ) {
        return "Joint and knee issues respond very well to physiotherapy. Whether it's a sports injury, arthritis, or post-surgical recovery, our therapists can help restore mobility and reduce pain. I'd recommend booking a consultation for a proper assessment.";
    }
    if (
        lower.includes("neck") ||
        lower.includes("shoulder") ||
        lower.includes("arm")
    ) {
        return "Neck and shoulder pain often stems from posture, stress, or injury. Our therapists specialize in manual therapy and corrective exercises for upper body issues. A consultation would help us understand your specific situation. Shall I help you book one?";
    }
    if (
        lower.includes("sport") ||
        lower.includes("injury") ||
        lower.includes("athletic") ||
        lower.includes("cricket") ||
        lower.includes("football")
    ) {
        return "Sports injuries need specialized care for safe and speedy recovery. Our sports rehabilitation therapists work with athletes at all levels. Early treatment prevents complications. Want to book a sports injury consultation?";
    }
    if (
        lower.includes("surgery") ||
        lower.includes("operation") ||
        lower.includes("post-op")
    ) {
        return "Post-surgical rehabilitation is crucial for optimal recovery. Our therapists create structured recovery programs tailored to your specific surgery. The sooner you start, the better the outcomes. I can help you schedule a post-surgery assessment.";
    }
    if (
        lower.includes("old") ||
        lower.includes("elder") ||
        lower.includes("grandm") ||
        lower.includes("grandf") ||
        lower.includes("senior")
    ) {
        return "We provide gentle, compassionate physiotherapy for elderly patients. Our geriatric specialists focus on balance, strength, and maintaining independence. Home visits are especially convenient for seniors. Would you like to book a session for your loved one?";
    }
    if (
        lower.includes("price") ||
        lower.includes("cost") ||
        lower.includes("fee") ||
        lower.includes("charge") ||
        lower.includes("kitna")
    ) {
        return "Our sessions start from PKR 2,500. We offer package deals: 5 sessions (10% off) and 10 sessions (20% off). We accept JazzCash, EasyPaisa, cards, and cash. Would you like to book a consultation to discuss pricing for your specific needs?";
    }
    if (
        lower.includes("book") ||
        lower.includes("appointment") ||
        lower.includes("schedule")
    ) {
        return "Great! You can book a consultation right away through our booking page. Choose your service, pick a time, and a verified therapist near you will be assigned. It takes less than 2 minutes! 📅";
    }

    // Generic responses that always push toward booking
    if (count >= 3) {
        return "Based on what you've described, I'd strongly recommend speaking with one of our qualified physiotherapists. They can do a detailed assessment and create a personalized treatment plan. The best next step would be to book a consultation — it's quick and easy!";
    }

    return "Thank you for sharing that. To give you the best advice, could you tell me more about where exactly you feel the pain, how long you've had it, and what makes it better or worse? This will help our therapists prepare for your consultation.";
}
