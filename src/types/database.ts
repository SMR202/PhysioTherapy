export interface Database {
    public: {
        Tables: {
            services: {
                Row: {
                    id: string;
                    slug: string;
                    title: string;
                    description: string;
                    long_description: string | null;
                    icon: string;
                    price: number;
                    duration_minutes: number;
                    created_at: string;
                };
                Insert: Omit<Database["public"]["Tables"]["services"]["Row"], "id" | "created_at">;
                Update: Partial<Database["public"]["Tables"]["services"]["Insert"]>;
            };
            therapists: {
                Row: {
                    id: string;
                    name: string;
                    email: string;
                    phone: string;
                    city: string;
                    areas_covered: string[];
                    specializations: string[];
                    bio: string | null;
                    avatar_url: string | null;
                    is_approved: boolean;
                    created_at: string;
                };
                Insert: Omit<Database["public"]["Tables"]["therapists"]["Row"], "id" | "created_at" | "is_approved">;
                Update: Partial<Database["public"]["Tables"]["therapists"]["Insert"]>;
            };
            available_slots: {
                Row: {
                    id: string;
                    therapist_id: string;
                    date: string;
                    start_time: string;
                    end_time: string;
                    is_booked: boolean;
                };
                Insert: Omit<Database["public"]["Tables"]["available_slots"]["Row"], "id" | "is_booked">;
                Update: Partial<Database["public"]["Tables"]["available_slots"]["Insert"]>;
            };
            bookings: {
                Row: {
                    id: string;
                    patient_name: string;
                    patient_phone: string;
                    patient_email: string | null;
                    patient_city: string;
                    patient_address: string;
                    service_id: string;
                    therapist_id: string | null;
                    slot_id: string | null;
                    status: "pending" | "confirmed" | "completed" | "cancelled";
                    payment_status: "unpaid" | "paid" | "collect_on_visit" | "refunded";
                    payment_method: "jazzcash" | "easypaisa" | "card" | "cash" | null;
                    amount: number;
                    notes: string | null;
                    whatsapp_sent: boolean;
                    created_at: string;
                };
                Insert: Omit<Database["public"]["Tables"]["bookings"]["Row"], "id" | "created_at" | "whatsapp_sent">;
                Update: Partial<Database["public"]["Tables"]["bookings"]["Insert"]>;
            };
            reviews: {
                Row: {
                    id: string;
                    booking_id: string | null;
                    patient_name: string;
                    city: string;
                    service: string;
                    rating: number;
                    comment: string;
                    is_approved: boolean;
                    created_at: string;
                };
                Insert: Omit<Database["public"]["Tables"]["reviews"]["Row"], "id" | "created_at" | "is_approved">;
                Update: Partial<Database["public"]["Tables"]["reviews"]["Insert"]>;
            };
            blog_posts: {
                Row: {
                    id: string;
                    slug: string;
                    title: string;
                    excerpt: string;
                    content: string;
                    cover_image_url: string | null;
                    service_id: string | null;
                    tags: string[];
                    is_published: boolean;
                    created_at: string;
                    updated_at: string;
                };
                Insert: Omit<Database["public"]["Tables"]["blog_posts"]["Row"], "id" | "created_at" | "updated_at" | "is_published">;
                Update: Partial<Database["public"]["Tables"]["blog_posts"]["Insert"]>;
            };
            payment_transactions: {
                Row: {
                    id: string;
                    booking_id: string;
                    method: "jazzcash" | "easypaisa" | "card" | "cash";
                    transaction_id: string | null;
                    amount: number;
                    status: "pending" | "completed" | "failed" | "refunded";
                    raw_response: Record<string, unknown> | null;
                    created_at: string;
                };
                Insert: Omit<Database["public"]["Tables"]["payment_transactions"]["Row"], "id" | "created_at">;
                Update: Partial<Database["public"]["Tables"]["payment_transactions"]["Insert"]>;
            };
            therapist_applications: {
                Row: {
                    id: string;
                    name: string;
                    email: string;
                    phone: string;
                    city: string;
                    qualifications: string;
                    experience_years: number;
                    specializations: string[];
                    resume_url: string | null;
                    message: string | null;
                    status: "pending" | "reviewed" | "approved" | "rejected";
                    created_at: string;
                };
                Insert: Omit<Database["public"]["Tables"]["therapist_applications"]["Row"], "id" | "created_at" | "status">;
                Update: Partial<Database["public"]["Tables"]["therapist_applications"]["Insert"]>;
            };
            chat_sessions: {
                Row: {
                    id: string;
                    session_token: string;
                    messages: Array<{ role: string; content: string }>;
                    converted_to_booking: boolean;
                    created_at: string;
                };
                Insert: Omit<Database["public"]["Tables"]["chat_sessions"]["Row"], "id" | "created_at" | "converted_to_booking">;
                Update: Partial<Database["public"]["Tables"]["chat_sessions"]["Insert"]>;
            };
        };
    };
}

// Convenience types
export type Service = Database["public"]["Tables"]["services"]["Row"];
export type Therapist = Database["public"]["Tables"]["therapists"]["Row"];
export type Booking = Database["public"]["Tables"]["bookings"]["Row"];
export type Review = Database["public"]["Tables"]["reviews"]["Row"];
export type BlogPost = Database["public"]["Tables"]["blog_posts"]["Row"];
export type TherapistApplication = Database["public"]["Tables"]["therapist_applications"]["Row"];
export type AvailableSlot = Database["public"]["Tables"]["available_slots"]["Row"];
