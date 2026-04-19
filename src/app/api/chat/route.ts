import { NextRequest, NextResponse } from "next/server";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";

const SYSTEM_PROMPT = `You are PhysioReach's friendly AI assistant. PhysioReach is a home-visit physiotherapy service operating across major cities in Pakistan (Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Sialkot, Gujranwala).

Key information:
- Services: Home Rehabilitation (PKR 2,500), Sports Injury Recovery (PKR 3,000), Chronic Pain Management (PKR 2,500), Post-Surgery Recovery (PKR 3,000), Geriatric Physiotherapy (PKR 2,500), Workplace Ergonomics (PKR 2,000)
- Payment: JazzCash, EasyPaisa, Debit/Credit Card, Cash on Visit
- Session packs: Single (PKR 2,500), 5-Session (PKR 11,250, 10% off), 10-Session (PKR 20,000, 20% off)
- Session duration: 45-60 minutes
- All therapists are verified, licensed, and background-checked
- Free cancellation up to 24 hours before appointment
- WhatsApp booking: +92 300 1234567

Your goals:
1. Be helpful, warm, and professional
2. Answer questions about physiotherapy, our services, and pricing
3. Gently guide users toward booking a consultation
4. If someone describes symptoms, provide general wellness advice and recommend they book a session for proper assessment
5. Keep responses concise (2-4 sentences max unless asked for detail)
6. Use PKR for all prices
7. Never diagnose conditions — always recommend professional assessment`;

export async function POST(req: NextRequest) {
    try {
        const { messages } = await req.json();

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json({ error: "Messages array required" }, { status: 400 });
        }

        // If no Gemini API key, return a helpful fallback
        if (!GEMINI_API_KEY) {
            const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || "";
            const reply = getFallbackReply(lastMessage);
            return NextResponse.json({ reply });
        }

        // Call Gemini API
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
                    contents: messages.map((m: { role: string; content: string }) => ({
                        role: m.role === "assistant" ? "model" : "user",
                        parts: [{ text: m.content }],
                    })),
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 300,
                    },
                }),
            }
        );

        if (!response.ok) {
            const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || "";
            return NextResponse.json({ reply: getFallbackReply(lastMessage) });
        }

        const data = await response.json();
        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'd be happy to help! Could you tell me more about what you're looking for?";

        return NextResponse.json({ reply });
    } catch {
        return NextResponse.json({
            reply: "I'm having a bit of trouble right now. You can always reach us on WhatsApp at +92 300 1234567 for immediate help!",
        });
    }
}

function getFallbackReply(message: string): string {
    if (message.includes("price") || message.includes("cost") || message.includes("fee") || message.includes("kitna")) {
        return "Our sessions start from PKR 2,000. Home Rehabilitation and Chronic Pain Management are PKR 2,500/session, while Sports Injury and Post-Surgery Recovery are PKR 3,000/session. We also offer 5-session (10% off) and 10-session (20% off) packages!";
    }
    if (message.includes("book") || message.includes("appointment") || message.includes("schedule")) {
        return "You can book a consultation right from our website! Just click the 'Book Consultation' button, pick your service, choose a date and time, and you're all set. You can also book via WhatsApp at +92 300 1234567.";
    }
    if (message.includes("back pain") || message.includes("back") || message.includes("spine")) {
        return "Back pain is very common and our Chronic Pain Management service (PKR 2,500/session) can help! Our therapists use manual therapy, exercises, and postural correction. I'd recommend booking a session for a proper assessment.";
    }
    if (message.includes("knee") || message.includes("joint") || message.includes("arthritis")) {
        return "Joint and knee issues respond really well to physiotherapy! Whether it's arthritis, a sports injury, or post-surgery recovery, our therapists can create a personalized home-based treatment plan. Want to book a session?";
    }
    if (message.includes("neck") || message.includes("shoulder")) {
        return "Neck and shoulder pain is often linked to posture and desk work. Our therapists can assess the root cause and provide targeted treatment at your home. Our Workplace Ergonomics assessment (PKR 2,000) is also great for prevention!";
    }
    if (message.includes("sport") || message.includes("cricket") || message.includes("football") || message.includes("gym")) {
        return "Sports injuries need expert care for proper recovery. Our Sports Injury Recovery service (PKR 3,000/session) includes sport-specific rehab, injury prevention, and return-to-sport protocols. Let's get you back in the game!";
    }
    if (message.includes("surgery") || message.includes("operation")) {
        return "Post-surgery physiotherapy is essential for optimal recovery. Our therapists follow surgeon-approved protocols for knee replacements, ACL reconstruction, hip surgeries, and more. Sessions are PKR 3,000 and we come to your home.";
    }
    if (message.includes("city") || message.includes("area") || message.includes("location") || message.includes("where")) {
        return "We currently serve Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Sialkot, and Gujranwala. Our therapists visit you at home in these cities!";
    }
    if (message.includes("payment") || message.includes("jazzcash") || message.includes("easypaisa")) {
        return "We accept JazzCash, EasyPaisa, Debit/Credit Cards, and Cash on Visit. You can choose your preferred payment method when booking. All digital payments are secure and instant!";
    }
    if (message.includes("hello") || message.includes("hi") || message.includes("hey") || message.includes("salam")) {
        return "Hello! Welcome to PhysioReach 👋 I'm here to help you with any questions about our physiotherapy services. Are you looking to book a session, or do you have a question about a specific condition?";
    }
    return "I'd love to help you! We offer home-visit physiotherapy across major cities in Pakistan, starting from PKR 2,000/session. Would you like to know about our services, pricing, or would you like to book a consultation?";
}
