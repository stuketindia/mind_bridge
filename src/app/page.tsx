import Link from "next/link";

const features = [
    {
        icon: "🔒",
        title: "100% Private & Confidential",
        description:
            "End-to-end encrypted sessions. Use a pseudonym if you prefer — no judgments, ever.",
    },
    {
        icon: "🎓",
        title: "Student-Friendly Pricing",
        description:
            "Starting at just ₹199/session. First session free. Because mental health shouldn't be a luxury.",
    },
    {
        icon: "✅",
        title: "Verified Professionals",
        description:
            "Every counselor is RCI-registered with verified credentials. Your safety is our priority.",
    },
    {
        icon: "📱",
        title: "Video Sessions from Anywhere",
        description:
            "Connect from your hostel, PG, or home. All you need is a phone and internet.",
    },
    {
        icon: "🌐",
        title: "Multiple Languages",
        description:
            "Speak in Hindi, English, Tamil, Telugu, Bengali, or your preferred language.",
    },
    {
        icon: "📊",
        title: "Track Your Progress",
        description:
            "Mood tracking, session notes, and wellness insights to see how far you've come.",
    },
];

const steps = [
    {
        number: "01",
        title: "Take a Quick Assessment",
        description:
            "Answer 5 simple questions about what you're going through. We'll match you with the right counselor.",
    },
    {
        number: "02",
        title: "Choose Your Counselor",
        description:
            "Browse verified counselors by specialty, language, price, and reviews. Find someone you connect with.",
    },
    {
        number: "03",
        title: "Book & Pay Securely",
        description:
            "Pick a convenient time slot and pay via UPI, card, or net banking. Completely hassle-free.",
    },
    {
        number: "04",
        title: "Start Your Session",
        description:
            "Join a private video call from the comfort of your space. Your counselor is here for you.",
    },
];

const pricingPlans = [
    {
        name: "Try Free",
        price: "₹0",
        period: "First session",
        description: "No commitment, no card needed",
        features: [
            "20-minute intro session",
            "Match with a counselor",
            "Confidential & private",
            "No strings attached",
        ],
        cta: "Start Free Session",
        highlighted: false,
    },
    {
        name: "Single Session",
        price: "₹199",
        period: "per session",
        description: "Perfect for trying it out",
        features: [
            "45-minute video session",
            "Choose your counselor",
            "Session notes shared",
            "Post-session chat support",
        ],
        cta: "Book Session",
        highlighted: true,
    },
    {
        name: "4-Session Pack",
        price: "₹699",
        period: "₹175/session",
        description: "Best for ongoing support",
        features: [
            "4 × 45-minute sessions",
            "Same counselor continuity",
            "Priority booking",
            "Mood tracker access",
            "Unlimited chat between sessions",
        ],
        cta: "Get Pack",
        highlighted: false,
    },
];

const testimonials = [
    {
        name: "Priya R.",
        college: "Delhi University",
        text: "I was scared to talk to anyone about my anxiety. MindBridge made it so easy and affordable. My counselor speaks Hindi and really understands college pressure.",
        rating: 5,
    },
    {
        name: "Arjun M.",
        college: "VIT Vellore",
        text: "The first free session convinced me. I've been doing weekly sessions for 2 months now and my focus has improved dramatically. Worth every rupee.",
        rating: 5,
    },
    {
        name: "Sneha K.",
        college: "BITS Pilani",
        text: "As someone from a tier-2 city, I never had access to good mental health support. MindBridge changed that. Private, professional, and so affordable.",
        rating: 5,
    },
];

export default function LandingPage() {
    return (
        <>
            {/* ===== HERO SECTION ===== */}
            <section className="gradient-hero relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl animate-float" />
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-200/20 rounded-full blur-3xl" />

                <div className="container-custom relative z-10 py-20 md:py-28 lg:py-36">
                    <div className="max-w-3xl mx-auto text-center">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6 animate-fade-in">
                            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                            Trusted by 5,000+ students across India
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-slide-up">
                            Your Mental Health
                            <br />
                            <span className="gradient-text">Deserves Attention</span>
                        </h1>

                        <p className="text-lg md:text-xl text-surface-600 mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.1s" }}>
                            Talk to verified mental health professionals through{" "}
                            <strong>private video sessions</strong> — starting at just{" "}
                            <strong className="text-primary-600">₹199</strong>. Your first session is{" "}
                            <strong className="text-accent-600">free</strong>.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                            <Link
                                href="/signup"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white gradient-primary rounded-full hover:opacity-90 transition-all shadow-lg hover:shadow-xl animate-pulse-glow"
                            >
                                Book Free Session →
                            </Link>
                            <Link
                                href="/counselors"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-primary-700 bg-white rounded-full hover:bg-primary-50 transition-all border border-primary-200 shadow-sm"
                            >
                                Browse Counselors
                            </Link>
                        </div>

                        {/* Trust indicators */}
                        <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-surface-500 animate-fade-in" style={{ animationDelay: "0.4s" }}>
                            <div className="flex items-center gap-1.5">
                                <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                100% Confidential
                            </div>
                            <div className="flex items-center gap-1.5">
                                <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                RCI Verified Counselors
                            </div>
                            <div className="flex items-center gap-1.5">
                                <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                Cancel Anytime
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== FEATURES SECTION ===== */}
            <section className="section-padding bg-white" id="features">
                <div className="container-custom">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Why Students Choose <span className="gradient-text">MindBridge</span>
                        </h2>
                        <p className="text-surface-500 text-lg max-w-2xl mx-auto">
                            Built specifically for Indian college students — affordable, private, and in your language.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="group p-6 rounded-2xl bg-surface-50 border border-surface-200/50 hover:border-primary-200 hover:shadow-soft transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="text-3xl mb-4">{feature.icon}</div>
                                <h3 className="font-heading text-lg font-semibold mb-2 group-hover:text-primary-700 transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-surface-500 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== HOW IT WORKS ===== */}
            <section className="section-padding bg-surface-50" id="how-it-works">
                <div className="container-custom">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            How It Works
                        </h2>
                        <p className="text-surface-500 text-lg max-w-2xl mx-auto">
                            From signup to your first session — it takes less than 5 minutes.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((step, index) => (
                            <div key={index} className="relative">
                                <div className="text-6xl font-heading font-bold text-primary-100 mb-3">
                                    {step.number}
                                </div>
                                <h3 className="font-heading text-lg font-semibold mb-2">
                                    {step.title}
                                </h3>
                                <p className="text-surface-500 text-sm leading-relaxed">
                                    {step.description}
                                </p>
                                {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-8 -right-4 text-primary-300">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== PRICING SECTION ===== */}
            <section className="section-padding bg-white" id="pricing">
                <div className="container-custom">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Pricing That <span className="gradient-text">Students Can Afford</span>
                        </h2>
                        <p className="text-surface-500 text-lg max-w-2xl mx-auto">
                            No hidden fees. No subscriptions required. Pay per session or save with packs.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {pricingPlans.map((plan, index) => (
                            <div
                                key={index}
                                className={`relative p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${plan.highlighted
                                        ? "border-primary-500 bg-primary-50/50 shadow-glow"
                                        : "border-surface-200 bg-white hover:border-primary-200 hover:shadow-soft"
                                    }`}
                            >
                                {plan.highlighted && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold gradient-primary text-white">
                                        MOST POPULAR
                                    </div>
                                )}
                                <h3 className="font-heading text-lg font-semibold mb-1">
                                    {plan.name}
                                </h3>
                                <p className="text-surface-500 text-sm mb-4">{plan.description}</p>
                                <div className="mb-6">
                                    <span className="text-4xl font-bold text-surface-900">
                                        {plan.price}
                                    </span>
                                    <span className="text-surface-500 text-sm ml-1">
                                        {plan.period}
                                    </span>
                                </div>
                                <ul className="space-y-3 mb-6">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm">
                                            <svg
                                                className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                            <span className="text-surface-600">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    href="/signup"
                                    className={`block w-full text-center py-3 rounded-full font-semibold text-sm transition-all ${plan.highlighted
                                            ? "gradient-primary text-white hover:opacity-90 shadow-md"
                                            : "bg-surface-100 text-surface-700 hover:bg-primary-50 hover:text-primary-700"
                                        }`}
                                >
                                    {plan.cta}
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== TESTIMONIALS ===== */}
            <section className="section-padding bg-surface-50">
                <div className="container-custom">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Stories from Real Students
                        </h2>
                        <p className="text-surface-500 text-lg max-w-2xl mx-auto">
                            Hear from students who took the first step towards better mental health.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className="p-6 rounded-2xl bg-white border border-surface-200/50 shadow-card hover:shadow-soft transition-all duration-300"
                            >
                                <div className="flex gap-0.5 mb-4">
                                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                                        <svg
                                            key={i}
                                            className="w-4 h-4 text-accent-400"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <p className="text-surface-600 text-sm leading-relaxed mb-4 italic">
                                    &ldquo;{testimonial.text}&rdquo;
                                </p>
                                <div>
                                    <p className="font-semibold text-sm text-surface-800">
                                        {testimonial.name}
                                    </p>
                                    <p className="text-xs text-surface-400">{testimonial.college}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CTA SECTION ===== */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 gradient-primary opacity-95" />
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-10 left-20 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
                    <div className="absolute bottom-10 right-20 w-60 h-60 bg-white/5 rounded-full blur-3xl" />
                </div>

                <div className="container-custom relative z-10 py-20 md:py-24 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Your Journey to Wellness Starts Today
                    </h2>
                    <p className="text-primary-100 text-lg max-w-xl mx-auto mb-8">
                        Take the first step — it&apos;s free, confidential, and you deserve it.
                    </p>
                    <Link
                        href="/signup"
                        className="inline-flex items-center px-8 py-4 text-base font-semibold text-primary-700 bg-white rounded-full hover:bg-primary-50 transition-all shadow-lg hover:shadow-xl"
                    >
                        Book Your Free Session →
                    </Link>
                </div>
            </section>
        </>
    );
}
