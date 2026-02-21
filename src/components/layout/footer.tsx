import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-surface-900 text-surface-300">
            {/* Crisis Banner */}
            <div className="bg-gradient-to-r from-red-600 to-red-500 text-white py-3">
                <div className="container-custom text-center text-sm font-medium">
                    🆘 If you&apos;re in crisis, please call{" "}
                    <a href="tel:9152987821" className="underline font-bold">
                        iCall: 9152987821
                    </a>{" "}
                    or{" "}
                    <a href="tel:18005990019" className="underline font-bold">
                        Vandrevala Foundation: 1800-599-0019
                    </a>{" "}
                    (24/7, Free)
                </div>
            </div>

            <div className="container-custom py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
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
                            <span className="font-heading text-xl font-bold text-white">
                                Mind<span className="text-primary-400">Bridge</span>
                            </span>
                        </Link>
                        <p className="text-sm text-surface-400 leading-relaxed">
                            Affordable mental health support for every Indian college student.
                            Your wellness journey starts here.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Platform
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { label: "Find Counselors", href: "/counselors" },
                                { label: "How It Works", href: "#how-it-works" },
                                { label: "Pricing", href: "#pricing" },
                                { label: "For Counselors", href: "/signup?role=counselor" },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-surface-400 hover:text-primary-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Support
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { label: "Help Center", href: "#" },
                                { label: "Community", href: "#" },
                                { label: "Privacy Policy", href: "#" },
                                { label: "Terms of Service", href: "#" },
                            ].map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-surface-400 hover:text-primary-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Connect
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="mailto:hello@mindbridge.in"
                                    className="text-sm text-surface-400 hover:text-primary-400 transition-colors"
                                >
                                    hello@mindbridge.in
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://instagram.com/mindbridge"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-surface-400 hover:text-primary-400 transition-colors"
                                >
                                    Instagram
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://twitter.com/mindbridge"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-surface-400 hover:text-primary-400 transition-colors"
                                >
                                    Twitter / X
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-surface-800 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-surface-500">
                        © {new Date().getFullYear()} MindBridge. All rights reserved.
                    </p>
                    <p className="text-xs text-surface-500">
                        Made with 💚 for Indian students
                    </p>
                </div>
            </div>
        </footer>
    );
}
