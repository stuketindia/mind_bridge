"use client";

import Link from "next/link";
import { useState } from "react";

const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM",
];

const dates = [
    { day: "Mon", date: "24", month: "Feb", available: true },
    { day: "Tue", date: "25", month: "Feb", available: true },
    { day: "Wed", date: "26", month: "Feb", available: true },
    { day: "Thu", date: "27", month: "Feb", available: false },
    { day: "Fri", date: "28", month: "Feb", available: true },
    { day: "Sat", date: "01", month: "Mar", available: true },
    { day: "Sun", date: "02", month: "Mar", available: false },
];

export default function BookingPage() {
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
    const [step, setStep] = useState(1);

    return (
        <div className="min-h-screen bg-surface-50">
            <div className="bg-white border-b border-surface-200">
                <div className="container-custom py-6">
                    <h1 className="text-2xl font-bold">Book Your Session</h1>
                    <p className="text-surface-500 text-sm mt-1">with Dr. Ananya Sharma</p>
                </div>
            </div>

            <div className="container-custom py-8">
                {/* Progress Steps */}
                <div className="flex items-center gap-4 mb-10 max-w-lg">
                    {["Choose Time", "Confirm", "Pay"].map((label, i) => (
                        <div key={i} className="flex items-center gap-2 flex-1">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i + 1 <= step ? "gradient-primary text-white" : "bg-surface-200 text-surface-500"
                                }`}>
                                {i + 1}
                            </div>
                            <span className={`text-sm font-medium ${i + 1 <= step ? "text-surface-900" : "text-surface-400"}`}>
                                {label}
                            </span>
                            {i < 2 && <div className={`flex-1 h-0.5 ${i + 1 < step ? "bg-primary-500" : "bg-surface-200"}`} />}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {step === 1 && (
                            <div className="bg-white rounded-2xl border border-surface-200/50 p-6">
                                <h2 className="font-heading text-lg font-semibold mb-6">Select Date & Time</h2>

                                {/* Date Picker */}
                                <div className="mb-8">
                                    <h3 className="text-sm font-medium text-surface-700 mb-3">Choose a Date</h3>
                                    <div className="flex gap-3 overflow-x-auto pb-2">
                                        {dates.map((d) => (
                                            <button
                                                key={d.date + d.month}
                                                onClick={() => d.available && setSelectedDate(d.date)}
                                                disabled={!d.available}
                                                className={`flex-shrink-0 w-20 py-3 rounded-xl border text-center transition-all ${selectedDate === d.date
                                                        ? "border-primary-500 bg-primary-50 text-primary-700"
                                                        : d.available
                                                            ? "border-surface-200 hover:border-primary-300 hover:bg-primary-50/50"
                                                            : "border-surface-100 bg-surface-50 text-surface-300 cursor-not-allowed"
                                                    }`}
                                            >
                                                <p className="text-xs font-medium">{d.day}</p>
                                                <p className="text-xl font-bold">{d.date}</p>
                                                <p className="text-xs">{d.month}</p>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Time Slots */}
                                {selectedDate && (
                                    <div>
                                        <h3 className="text-sm font-medium text-surface-700 mb-3">Available Slots</h3>
                                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                            {timeSlots.map((slot) => (
                                                <button
                                                    key={slot}
                                                    onClick={() => setSelectedSlot(slot)}
                                                    className={`py-3 rounded-xl border text-sm font-medium transition-all ${selectedSlot === slot
                                                            ? "border-primary-500 bg-primary-50 text-primary-700"
                                                            : "border-surface-200 hover:border-primary-300 text-surface-600"
                                                        }`}
                                                >
                                                    {slot}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {selectedSlot && (
                                    <button
                                        onClick={() => setStep(2)}
                                        className="mt-6 w-full py-3 rounded-xl font-semibold text-sm text-white gradient-primary hover:opacity-90 transition-opacity shadow-md"
                                    >
                                        Continue to Confirm
                                    </button>
                                )}
                            </div>
                        )}

                        {step === 2 && (
                            <div className="bg-white rounded-2xl border border-surface-200/50 p-6">
                                <h2 className="font-heading text-lg font-semibold mb-6">Confirm Your Booking</h2>

                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between items-center py-3 border-b border-surface-100">
                                        <span className="text-sm text-surface-500">Counselor</span>
                                        <span className="text-sm font-medium">Dr. Ananya Sharma</span>
                                    </div>
                                    <div className="flex justify-between items-center py-3 border-b border-surface-100">
                                        <span className="text-sm text-surface-500">Date</span>
                                        <span className="text-sm font-medium">{selectedDate} Feb 2026</span>
                                    </div>
                                    <div className="flex justify-between items-center py-3 border-b border-surface-100">
                                        <span className="text-sm text-surface-500">Time</span>
                                        <span className="text-sm font-medium">{selectedSlot}</span>
                                    </div>
                                    <div className="flex justify-between items-center py-3 border-b border-surface-100">
                                        <span className="text-sm text-surface-500">Duration</span>
                                        <span className="text-sm font-medium">45 minutes</span>
                                    </div>
                                    <div className="flex justify-between items-center py-3">
                                        <span className="text-sm text-surface-500">Session Type</span>
                                        <span className="text-sm font-medium">🎥 Video Call</span>
                                    </div>
                                </div>

                                {/* Notes */}
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">
                                        Anything you&apos;d like your counselor to know? (Optional)
                                    </label>
                                    <textarea
                                        placeholder="e.g., I've been feeling anxious about exams lately..."
                                        rows={3}
                                        className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none resize-none"
                                    />
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setStep(1)}
                                        className="flex-1 py-3 rounded-xl font-semibold text-sm text-surface-600 bg-surface-100 hover:bg-surface-200 transition-colors"
                                    >
                                        Back
                                    </button>
                                    <button
                                        onClick={() => setStep(3)}
                                        className="flex-1 py-3 rounded-xl font-semibold text-sm text-white gradient-primary hover:opacity-90 transition-opacity shadow-md"
                                    >
                                        Proceed to Pay
                                    </button>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="bg-white rounded-2xl border border-surface-200/50 p-6 text-center">
                                <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-3xl mx-auto mb-4">
                                    💳
                                </div>
                                <h2 className="font-heading text-lg font-semibold mb-2">Payment</h2>
                                <p className="text-surface-500 text-sm mb-6">
                                    You&apos;ll be redirected to Razorpay to complete your payment securely.
                                </p>
                                <button className="w-full py-3 rounded-xl font-semibold text-sm text-white gradient-primary hover:opacity-90 transition-opacity shadow-md mb-3">
                                    Pay ₹299 with Razorpay
                                </button>
                                <p className="text-xs text-surface-400">
                                    Supports UPI, Credit/Debit Cards, Net Banking
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Sidebar - Summary */}
                    <aside>
                        <div className="bg-white rounded-2xl border border-surface-200/50 p-6 sticky top-24">
                            <h3 className="font-heading font-semibold mb-4">Booking Summary</h3>
                            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-surface-100">
                                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-white font-bold">
                                    AS
                                </div>
                                <div>
                                    <p className="font-medium text-sm">Dr. Ananya Sharma</p>
                                    <p className="text-xs text-surface-500">Clinical Psychologist</p>
                                </div>
                            </div>
                            <div className="space-y-3 mb-4 pb-4 border-b border-surface-100">
                                <div className="flex justify-between text-sm">
                                    <span className="text-surface-500">Session fee</span>
                                    <span className="font-medium">₹299</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-surface-500">Platform fee</span>
                                    <span className="font-medium">₹0</span>
                                </div>
                            </div>
                            <div className="flex justify-between text-sm font-bold">
                                <span>Total</span>
                                <span className="text-primary-600">₹299</span>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
