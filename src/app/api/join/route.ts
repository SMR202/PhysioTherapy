import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { name, email, phone, city, qualifications, experience_years, specializations, message } = body;

        if (!name || !email || !phone || !city || !qualifications) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const application = {
            id: `APP-${Date.now()}`,
            name,
            email,
            phone,
            city,
            qualifications,
            experience_years: experience_years || 0,
            specializations: specializations || [],
            message: message || "",
            status: "pending",
            createdAt: new Date().toISOString(),
        };

        console.log("New therapist application:", application);

        // TODO: Save to Supabase
        // TODO: Send notification email to admin
        // TODO: Send confirmation email to applicant

        return NextResponse.json({ success: true, applicationId: application.id });
    } catch {
        return NextResponse.json({ error: "Failed to submit application" }, { status: 500 });
    }
}
