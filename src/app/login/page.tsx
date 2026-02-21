"use client";

import Link from "next/link";
import { useState } from "react";

type Role = "student" | "counselor";

export default function LoginPage() {
    const [role, setRole] = useState<Role | null>(null);

    // Role Selection Screen
    if (!role) {
        return (
            <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center gradient-hero py-12 relative overflow-hidden">
                {/* Decorative blobs */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl animate-float" />
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-200/20 rounded-full blur-3xl" />

                <div className="w-full max-w-2xl mx-4 relative z-10">
                    <div className="text-center mb-10 animate-fade-in">
                        <h1 className="text-3xl md:text-4xl font-bold mb-3">
                            Welcome to <span className="gradient-text">MindBridge</span>
                        </h1>
                        <p className="text-surface-500 text-lg">How would you like to continue?</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-up">
                        {/* Student Card */}
                        <button
                            onClick={() => setRole("student")}
                            className="group relative bg-white rounded-3xl border-2 border-surface-200 p-8 text-left hover:border-primary-400 hover:shadow-glow transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                        >
                            {/* Warm gradient overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-teal-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-primary-100 flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition-transform duration-300">
                                    🧘
                                </div>
                                <h2 className="font-heading text-xl font-bold mb-2 group-hover:text-primary-700 transition-colors">
                                    I&apos;m a Student
                                </h2>
                                <p className="text-surface-500 text-sm leading-relaxed mb-4">
                                    Looking for a safe space to talk? Connect with a caring professional who understands you.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {["🔒 Private", "💚 Safe", "₹199"].map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 text-xs font-medium rounded-full bg-primary-50 text-primary-700 group-hover:bg-white/70 transition-colors"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-5 flex items-center text-primary-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                                    Continue as Student →
                                </div>
                            </div>
                        </button>

                        {/* Counselor Card */}
                        <button
                            onClick={() => setRole("counselor")}
                            className="group relative bg-white rounded-3xl border-2 border-surface-200 p-8 text-left hover:border-surface-700 hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                        >
                            {/* Professional gradient overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-surface-50 to-slate-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-surface-100 flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition-transform duration-300">
                                    🩺
                                </div>
                                <h2 className="font-heading text-xl font-bold mb-2 group-hover:text-surface-900 transition-colors">
                                    I&apos;m a Counselor
                                </h2>
                                <p className="text-surface-500 text-sm leading-relaxed mb-4">
                                    Access your professional dashboard, manage sessions, and help students thrive.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {["📊 Dashboard", "🎥 Sessions", "💰 Earnings"].map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 text-xs font-medium rounded-full bg-surface-100 text-surface-600 group-hover:bg-white/70 transition-colors"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-5 flex items-center text-surface-700 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                                    Continue as Counselor →
                                </div>
                            </div>
                        </button>
                    </div>

                    <p className="text-center text-sm text-surface-400 mt-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
                        Don&apos;t have an account?{" "}
                        <Link href="/signup" className="text-primary-600 font-semibold hover:underline">
                            Sign up free
                        </Link>
                    </p>
                </div>
            </div>
        );
    }

    // Student Login
    if (role === "student") {
        return <StudentLogin onBack={() => setRole(null)} />;
    }

    // Counselor Login
    return <CounselorLogin onBack={() => setRole(null)} />;
}

/* ============================================ */
/* STUDENT LOGIN — Warm, Safe, Approachable     */
/* ============================================ */

function StudentLogin({ onBack }: { onBack: () => void }) {
    const [loginMethod, setLoginMethod] = useState<"phone" | "email">("phone");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <div className="min-h-[calc(100vh-4rem)] flex relative overflow-hidden">
            {/* Left Panel — Emotional / Trust building */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-50 via-teal-50 to-emerald-50 relative items-center justify-center p-12">
                {/* Decorative elements */}
                <div className="absolute top-20 left-10 w-40 h-40 bg-primary-200/40 rounded-full blur-2xl animate-float" />
                <div className="absolute bottom-20 right-10 w-60 h-60 bg-teal-200/30 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary-100/20 rounded-full blur-3xl" />

                <div className="relative z-10 max-w-md">
                    <div className="text-6xl mb-6 animate-float">🌿</div>
                    <h2 className="font-heading text-3xl font-bold text-surface-800 mb-4 leading-tight">
                        Your feelings are valid.
                        <br />
                        <span className="text-primary-600">You&apos;re not alone.</span>
                    </h2>
                    <p className="text-surface-600 leading-relaxed mb-8">
                        Join thousands of students who found the support they needed. Everything here is completely private, confidential, and at your pace.
                    </p>

                    {/* Trust indicators */}
                    <div className="space-y-4">
                        {[
                            { icon: "🔒", text: "End-to-end encrypted sessions" },
                            { icon: "🥷", text: "Use a nickname — stay anonymous" },
                            { icon: "💚", text: "No one will know you're here" },
                            { icon: "📱", text: "Talk from your hostel, PG, or home" },
                        ].map((item) => (
                            <div key={item.text} className="flex items-center gap-3 bg-white/50 rounded-xl px-4 py-3 backdrop-blur-sm">
                                <span className="text-lg">{item.icon}</span>
                                <span className="text-sm text-surface-700 font-medium">{item.text}</span>
                            </div>
                        ))}
                    </div>

                    {/* Quote */}
                    <div className="mt-8 p-5 bg-white/60 rounded-2xl backdrop-blur-sm border border-white/40">
                        <p className="text-sm text-surface-600 italic leading-relaxed">
                            &ldquo;I was scared at first, but my counselor made me feel so comfortable. Best decision I made this semester.&rdquo;
                        </p>
                        <p className="text-xs text-surface-400 mt-2">— Sneha, 3rd year, BITS Pilani</p>
                    </div>
                </div>
            </div>

            {/* Right Panel — Login Form */}
            <div className="flex-1 flex items-center justify-center bg-white p-6 lg:p-12">
                <div className="w-full max-w-md">
                    {/* Back Button */}
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-sm text-surface-500 hover:text-primary-600 transition-colors mb-8 group"
                    >
                        <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                        Back
                    </button>

                    {/* Header */}
                    <div className="mb-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-medium mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                            100% Private & Confidential
                        </div>
                        <h1 className="text-2xl font-bold mb-1">Welcome back 💚</h1>
                        <p className="text-surface-500 text-sm">
                            Your safe space is just a step away
                        </p>
                    </div>

                    {/* Google Login */}
                    <button className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-2xl border border-surface-200 hover:bg-surface-50 transition-all font-medium text-sm shadow-sm hover:shadow-md">
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        Continue with Google
                    </button>

                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-surface-200" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-3 text-surface-400">Or use your phone</span>
                        </div>
                    </div>

                    {/* Toggle */}
                    <div className="flex bg-primary-50 rounded-2xl p-1 mb-6">
                        <button
                            onClick={() => setLoginMethod("phone")}
                            className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-all ${loginMethod === "phone"
                                    ? "bg-white text-primary-700 shadow-sm"
                                    : "text-surface-500 hover:text-primary-600"
                                }`}
                        >
                            📱 Phone OTP
                        </button>
                        <button
                            onClick={() => setLoginMethod("email")}
                            className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-all ${loginMethod === "email"
                                    ? "bg-white text-primary-700 shadow-sm"
                                    : "text-surface-500 hover:text-primary-600"
                                }`}
                        >
                            ✉️ Email
                        </button>
                    </div>

                    {/* Form */}
                    <form className="space-y-4">
                        {loginMethod === "phone" ? (
                            <div>
                                <label className="block text-sm font-medium text-surface-700 mb-1.5">
                                    Phone Number
                                </label>
                                <div className="flex">
                                    <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-surface-200 bg-surface-50 text-surface-500 text-sm">
                                        +91
                                    </span>
                                    <input
                                        type="tel"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="Enter your phone number"
                                        className="flex-1 px-4 py-3 rounded-r-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none"
                                    />
                                </div>
                                <p className="text-xs text-surface-400 mt-1.5">We&apos;ll send an OTP — no password needed!</p>
                            </div>
                        ) : (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Email</label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@college.edu"
                                        className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Password</label>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none"
                                    />
                                </div>
                            </>
                        )}

                        <button
                            type="submit"
                            className="w-full py-3.5 rounded-2xl font-semibold text-sm text-white gradient-primary hover:opacity-90 transition-opacity shadow-md hover:shadow-lg"
                        >
                            {loginMethod === "phone" ? "Send OTP 📲" : "Log In 💚"}
                        </button>
                    </form>

                    {/* Footer */}
                    <div className="mt-8 space-y-3">
                        <p className="text-center text-sm text-surface-500">
                            New here?{" "}
                            <Link href="/signup" className="text-primary-600 font-semibold hover:underline">
                                Create your safe space
                            </Link>
                        </p>
                        <p className="text-center text-xs text-surface-400">
                            🔒 Your data is encrypted and never shared with anyone
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ============================================ */
/* COUNSELOR LOGIN — Professional, Clinical     */
/* ============================================ */

function CounselorLogin({ onBack }: { onBack: () => void }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <div className="min-h-[calc(100vh-4rem)] flex relative overflow-hidden">
            {/* Left Panel — Professional Credibility */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-surface-900 via-surface-800 to-surface-900 relative items-center justify-center p-12">
                {/* Subtle decorative elements */}
                <div className="absolute top-0 left-0 w-full h-full opacity-10">
                    <div className="absolute top-20 right-20 w-40 h-40 border border-primary-400 rounded-full" />
                    <div className="absolute bottom-32 left-16 w-24 h-24 border border-primary-400/50 rounded-full" />
                    <div className="absolute top-1/2 right-1/3 w-16 h-16 border border-primary-300/30 rounded-full" />
                </div>

                <div className="relative z-10 max-w-md">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
                                <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
                                <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 .8 7.93" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-white font-heading font-bold text-lg">MindBridge</p>
                            <p className="text-primary-400 text-xs font-medium uppercase tracking-wider">Counselor Portal</p>
                        </div>
                    </div>

                    <h2 className="font-heading text-3xl font-bold text-white mb-4 leading-tight">
                        Empower students.
                        <br />
                        <span className="text-primary-400">Build your practice.</span>
                    </h2>
                    <p className="text-surface-300 leading-relaxed mb-10">
                        Manage your sessions, track earnings, and make a meaningful impact — all from one professional dashboard.
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-10">
                        {[
                            { value: "5,000+", label: "Students helped" },
                            { value: "127", label: "Active counselors" },
                            { value: "4.8★", label: "Avg. rating" },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center p-3 rounded-xl bg-white/5 border border-white/10">
                                <p className="text-white font-bold text-lg">{stat.value}</p>
                                <p className="text-surface-400 text-xs mt-0.5">{stat.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Perks */}
                    <div className="space-y-3">
                        {[
                            { icon: "💰", text: "Set your own session rates" },
                            { icon: "📅", text: "Flexible scheduling" },
                            { icon: "📊", text: "Analytics & earning reports" },
                            { icon: "🏦", text: "Weekly payouts via bank transfer" },
                        ].map((item) => (
                            <div key={item.text} className="flex items-center gap-3">
                                <span className="text-lg">{item.icon}</span>
                                <span className="text-sm text-surface-300">{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Panel — Login Form */}
            <div className="flex-1 flex items-center justify-center bg-surface-50 p-6 lg:p-12">
                <div className="w-full max-w-md">
                    {/* Back Button */}
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-sm text-surface-500 hover:text-surface-700 transition-colors mb-8 group"
                    >
                        <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                        Back
                    </button>

                    <div className="bg-white rounded-2xl shadow-elevated p-8 border border-surface-200/50">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-100 text-surface-600 text-xs font-medium mb-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-surface-500" />
                                Professional Portal
                            </div>
                            <h1 className="text-2xl font-bold mb-1">Counselor Login</h1>
                            <p className="text-surface-500 text-sm">
                                Access your professional dashboard
                            </p>
                        </div>

                        {/* Google Login */}
                        <button className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl border border-surface-200 hover:bg-surface-50 transition-all font-medium text-sm mb-6">
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            Sign in with Google
                        </button>

                        <div className="relative mb-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-surface-200" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white px-3 text-surface-400">Or use credentials</span>
                            </div>
                        </div>

                        {/* Form — Email/Password only for counselors */}
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-surface-700 mb-1.5">
                                    Professional Email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="dr.name@practice.com"
                                    className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-surface-300/50 focus:border-surface-400 transition-all text-sm outline-none"
                                />
                            </div>
                            <div>
                                <div className="flex items-center justify-between mb-1.5">
                                    <label className="block text-sm font-medium text-surface-700">Password</label>
                                    <Link href="#" className="text-xs text-primary-600 hover:underline">
                                        Forgot password?
                                    </Link>
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-surface-300/50 focus:border-surface-400 transition-all text-sm outline-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3.5 rounded-xl font-semibold text-sm text-white bg-surface-900 hover:bg-surface-800 transition-colors shadow-md"
                            >
                                Sign In →
                            </button>
                        </form>

                        <div className="mt-6 pt-6 border-t border-surface-100">
                            <p className="text-center text-sm text-surface-500">
                                Want to join as a counselor?{" "}
                                <Link
                                    href="/signup?role=counselor"
                                    className="text-surface-800 font-semibold hover:underline"
                                >
                                    Apply here
                                </Link>
                            </p>
                        </div>
                    </div>

                    {/* Trust Footer */}
                    <div className="mt-6 flex items-center justify-center gap-4 text-xs text-surface-400">
                        <span>🔒 Secure login</span>
                        <span>•</span>
                        <span>HIPAA compliant</span>
                        <span>•</span>
                        <span>RCI verified</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
