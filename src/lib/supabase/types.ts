// Database types — will be auto-generated from Supabase schema
// For now, manual type definitions matching our schema

export type UserRole = "student" | "counselor" | "admin";
export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type PaymentStatus = "pending" | "completed" | "failed" | "refunded";

export interface Profile {
    id: string;
    full_name: string;
    email: string;
    phone: string | null;
    avatar_url: string | null;
    role: UserRole;
    created_at: string;
    updated_at: string;
}

export interface CounselorProfile {
    id: string;
    user_id: string;
    bio: string;
    specialties: string[];
    qualifications: string;
    rci_number: string;
    hourly_rate: number;
    languages: string[];
    experience_years: number;
    is_verified: boolean;
    total_sessions: number;
    rating: number;
    review_count: number;
    created_at: string;
    updated_at: string;
}

export interface Availability {
    id: string;
    counselor_id: string;
    day_of_week: number; // 0-6 (Sunday-Saturday)
    start_time: string;
    end_time: string;
    is_active: boolean;
}

export interface Booking {
    id: string;
    student_id: string;
    counselor_id: string;
    scheduled_at: string;
    duration_minutes: number;
    status: BookingStatus;
    notes: string | null;
    payment_id: string | null;
    created_at: string;
    updated_at: string;
}

export interface Payment {
    id: string;
    booking_id: string;
    amount: number;
    currency: string;
    razorpay_order_id: string | null;
    razorpay_payment_id: string | null;
    status: PaymentStatus;
    created_at: string;
}

export interface Review {
    id: string;
    booking_id: string;
    student_id: string;
    counselor_id: string;
    rating: number; // 1-5
    comment: string | null;
    created_at: string;
}

export interface MoodLog {
    id: string;
    student_id: string;
    mood_score: number; // 1-10
    notes: string | null;
    created_at: string;
}
