"use client";

import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "923001234567";
const WHATSAPP_MESSAGE = encodeURIComponent(
    "Hi! I'd like to book a physiotherapy session with PhysioReach. Can you help me?",
);

export default function WhatsAppButton() {
    return (
        <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 left-6 z-40 whatsapp-green text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 animate-pulse-glow"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle className="w-7 h-7" />
        </a>
    );
}
