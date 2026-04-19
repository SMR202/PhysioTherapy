import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { name, rating, service, text } = body;

        if (!name || !rating || !text) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const review = {
            id: `REV-${Date.now()}`,
            name,
            rating: Math.min(5, Math.max(1, rating)),
            service: service || "General",
            text,
            status: "pending_approval",
            createdAt: new Date().toISOString(),
        };

        console.log("New review submitted:", review);

        // TODO: Save to Supabase
        // TODO: Notify admin for approval

        return NextResponse.json({ success: true, message: "Review submitted for approval" });
    } catch {
        return NextResponse.json({ error: "Failed to submit review" }, { status: 500 });
    }
}

export async function GET() {
    // Return placeholder reviews — in production, fetch from Supabase
    const reviews = [
        { id: 1, name: "Ahmed Khan", city: "Lahore", rating: 5, service: "Home Rehabilitation", text: "Excellent home-visit service. The therapist was professional and punctual.", date: "2025-01-10" },
        { id: 2, name: "Fatima Noor", city: "Karachi", rating: 5, service: "Chronic Pain Management", text: "Life-changing experience. My back pain is finally manageable.", date: "2025-01-05" },
        { id: 3, name: "Usman Ali", city: "Islamabad", rating: 5, service: "Sports Injury Recovery", text: "Got me back on the cricket pitch in 4 weeks. Amazing!", date: "2024-12-28" },
    ];

    return NextResponse.json({ reviews, total: reviews.length });
}
