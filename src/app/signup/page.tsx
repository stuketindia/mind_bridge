"use client";

import Link from "next/link";
import { useState } from "react";

export default function SignupPage() {
    const [role, setRole] = useState<"student" | "counselor">("student");
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        college: "",
        year: "",
        password: "",
        // Counselor fields
        qualifications: "",
        rciNumber: "",
        specialties: "",
        experience: "",
    });

    const updateField = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center gradient-hero py-12">
            <div className="w-full max-w-lg mx-4">
                <div className="bg-white rounded-2xl shadow-elevated p-8 border border-surface-200/50">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold mb-2">Create Your Account</h1>
                        <p className="text-surface-500 text-sm">
                            {role === "student"
                                ? "Start your journey to better mental health"
                                : "Help students as a verified counselor"}
                        </p>
                    </div>

                    {/* Role Selector */}
                    <div className="flex bg-surface-100 rounded-xl p-1 mb-8">
                        <button
                            onClick={() => { setRole("student"); setStep(1); }}
                            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${role === "student"
                                    ? "bg-white text-surface-900 shadow-sm"
                                    : "text-surface-500"
                                }`}
                        >
                            🎓 I&apos;m a Student
                        </button>
                        <button
                            onClick={() => { setRole("counselor"); setStep(1); }}
                            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${role === "counselor"
                                    ? "bg-white text-surface-900 shadow-sm"
                                    : "text-surface-500"
                                }`}
                        >
                            🩺 I&apos;m a Counselor
                        </button>
                    </div>

                    {/* Progress Steps */}
                    <div className="flex items-center gap-2 mb-8">
                        {[1, 2].map((s) => (
                            <div
                                key={s}
                                className={`flex-1 h-1.5 rounded-full transition-all ${s <= step ? "bg-primary-500" : "bg-surface-200"
                                    }`}
                            />
                        ))}
                    </div>

                    {/* Google Login */}
                    {step === 1 && (
                        <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-surface-200 hover:bg-surface-50 transition-colors font-medium text-sm mb-6">
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            Continue with Google
                        </button>
                    )}

                    {step === 1 && (
                        <div className="relative mb-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-surface-200" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white px-3 text-surface-400">Or fill in details</span>
                            </div>
                        </div>
                    )}

                    {/* Form */}
                    <form className="space-y-4">
                        {step === 1 && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Full Name</label>
                                    <input
                                        type="text"
                                        value={formData.fullName}
                                        onChange={(e) => updateField("fullName", e.target.value)}
                                        placeholder="Enter your full name"
                                        className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Email</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => updateField("email", e.target.value)}
                                        placeholder="you@college.edu"
                                        className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Phone Number</label>
                                    <div className="flex">
                                        <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-surface-200 bg-surface-50 text-surface-500 text-sm">+91</span>
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => updateField("phone", e.target.value)}
                                            placeholder="Enter your phone number"
                                            className="flex-1 px-4 py-3 rounded-r-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Password</label>
                                    <input
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => updateField("password", e.target.value)}
                                        placeholder="Create a strong password"
                                        className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none"
                                    />
                                </div>
                            </>
                        )}

                        {step === 2 && role === "student" && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">College / University</label>
                                    <input
                                        type="text"
                                        value={formData.college}
                                        onChange={(e) => updateField("college", e.target.value)}
                                        placeholder="e.g., Delhi University"
                                        className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Year of Study</label>
                                    <select
                                        value={formData.year}
                                        onChange={(e) => updateField("year", e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none bg-white"
                                    >
                                        <option value="">Select year</option>
                                        <option value="1">1st Year</option>
                                        <option value="2">2nd Year</option>
                                        <option value="3">3rd Year</option>
                                        <option value="4">4th Year</option>
                                        <option value="pg">Post Graduate</option>
                                    </select>
                                </div>
                            </>
                        )}

                        {step === 2 && role === "counselor" && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Qualifications</label>
                                    <input
                                        type="text"
                                        value={formData.qualifications}
                                        onChange={(e) => updateField("qualifications", e.target.value)}
                                        placeholder="e.g., M.Phil Clinical Psychology"
                                        className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">RCI Registration Number</label>
                                    <input
                                        type="text"
                                        value={formData.rciNumber}
                                        onChange={(e) => updateField("rciNumber", e.target.value)}
                                        placeholder="Enter your RCI number"
                                        className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Specialties</label>
                                    <input
                                        type="text"
                                        value={formData.specialties}
                                        onChange={(e) => updateField("specialties", e.target.value)}
                                        placeholder="e.g., Anxiety, Depression, Academic Stress"
                                        className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Years of Experience</label>
                                    <input
                                        type="number"
                                        value={formData.experience}
                                        onChange={(e) => updateField("experience", e.target.value)}
                                        placeholder="e.g., 5"
                                        className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none"
                                    />
                                </div>
                            </>
                        )}

                        <div className="flex gap-3 pt-2">
                            {step > 1 && (
                                <button
                                    type="button"
                                    onClick={() => setStep(step - 1)}
                                    className="flex-1 py-3 rounded-xl font-semibold text-sm text-surface-600 bg-surface-100 hover:bg-surface-200 transition-colors"
                                >
                                    Back
                                </button>
                            )}
                            {step < 2 ? (
                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="flex-1 py-3 rounded-xl font-semibold text-sm text-white gradient-primary hover:opacity-90 transition-opacity shadow-md"
                                >
                                    Continue
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    className="flex-1 py-3 rounded-xl font-semibold text-sm text-white gradient-primary hover:opacity-90 transition-opacity shadow-md"
                                >
                                    {role === "student" ? "Create Account" : "Apply as Counselor"}
                                </button>
                            )}
                        </div>
                    </form>

                    <p className="text-center text-sm text-surface-500 mt-6">
                        Already have an account?{" "}
                        <Link href="/login" className="text-primary-600 font-semibold hover:underline">
                            Log in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
