"use client";

import Link from "next/link";
import { useState } from "react";

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 glass border-b border-surface-200/50">
            <div className="container-custom">
                <div className="flex items-center justify-between h-16 md:h-18">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
                                <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
                                <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 .8 7.93" />
                            </svg>
                        </div>
                        <span className="font-heading text-xl font-bold text-surface-900">
                            Mind<span className="text-primary-600">Bridge</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link
                            href="/counselors"
                            className="text-sm font-medium text-surface-600 hover:text-primary-600 transition-colors"
                        >
                            Find Counselors
                        </Link>
                        <Link
                            href="#how-it-works"
                            className="text-sm font-medium text-surface-600 hover:text-primary-600 transition-colors"
                        >
                            How It Works
                        </Link>
                        <Link
                            href="#pricing"
                            className="text-sm font-medium text-surface-600 hover:text-primary-600 transition-colors"
                        >
                            Pricing
                        </Link>
                        <Link
                            href="/login"
                            className="text-sm font-medium text-surface-600 hover:text-primary-600 transition-colors"
                        >
                            Log In
                        </Link>
                        <Link
                            href="/signup"
                            className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white gradient-primary rounded-full hover:opacity-90 transition-opacity shadow-sm hover:shadow-md"
                        >
                            Get Started Free
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-surface-100 transition-colors"
                        aria-label="Toggle menu"
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            {isMenuOpen ? (
                                <>
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </>
                            ) : (
                                <>
                                    <line x1="4" y1="8" x2="20" y2="8" />
                                    <line x1="4" y1="16" x2="20" y2="16" />
                                </>
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden border-t border-surface-200/50 py-4 animate-fade-in">
                        <div className="flex flex-col gap-3">
                            <Link
                                href="/counselors"
                                className="px-3 py-2 text-sm font-medium text-surface-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                            >
                                Find Counselors
                            </Link>
                            <Link
                                href="#how-it-works"
                                className="px-3 py-2 text-sm font-medium text-surface-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                            >
                                How It Works
                            </Link>
                            <Link
                                href="#pricing"
                                className="px-3 py-2 text-sm font-medium text-surface-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                            >
                                Pricing
                            </Link>
                            <Link
                                href="/login"
                                className="px-3 py-2 text-sm font-medium text-surface-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                            >
                                Log In
                            </Link>
                            <Link
                                href="/signup"
                                className="mx-3 mt-2 inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white gradient-primary rounded-full"
                            >
                                Get Started Free
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
