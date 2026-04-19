import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { service, date, time, name, phone, email, city, address, notes, paymentMethod } = body;

        // Validate required fields
        if (!service || !date || !time || !name || !phone || !city || !address) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // In production, this would save to Supabase
        // For now, we log and return success
        const booking = {
            id: `BK-${Date.now()}`,
            service,
            date,
            time,
            patient: { name, phone, email, city, address, notes },
            paymentMethod,
            status: "confirmed",
            createdAt: new Date().toISOString(),
        };

        console.log("New booking:", booking);

        // TODO: Save to Supabase when credentials are configured
        // const { data, error } = await supabaseAdmin.from("bookings").insert({...}).select().single();

        // TODO: Send WhatsApp notification via API
        // TODO: Send email confirmation

        return NextResponse.json({
            success: true,
            booking: {
                id: booking.id,
                status: booking.status,
            },
        });
    } catch {
        return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
    }
}

export async function GET() {
    // Public endpoint to get available slots
    // In production, this would query Supabase for available therapist slots
    const slots = {
        availableTimes: [
            "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
            "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
        ],
        blockedDates: [] as string[],
    };

    return NextResponse.json(slots);
}
