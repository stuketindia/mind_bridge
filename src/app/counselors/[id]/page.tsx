import Link from "next/link";

const counselor = {
    id: 1,
    name: "Dr. Ananya Sharma",
    title: "Clinical Psychologist",
    bio: "I'm a clinical psychologist with 8 years of experience specializing in anxiety, depression, and academic stress among college students. I believe every student deserves support in navigating the challenges of higher education. My approach combines CBT and mindfulness-based techniques tailored to each individual's needs.",
    specialties: ["Anxiety", "Depression", "Academic Stress", "Perfectionism", "Social Anxiety"],
    languages: ["English", "Hindi"],
    qualifications: ["M.Phil Clinical Psychology - NIMHANS", "RCI Registered - A12345"],
    experience: 8,
    rating: 4.9,
    reviews: 127,
    price: 299,
    totalSessions: 890,
    image: "AS",
    availability: [
        { day: "Monday", slots: ["10:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"] },
        { day: "Tuesday", slots: ["10:00 AM", "3:00 PM", "5:00 PM"] },
        { day: "Wednesday", slots: ["11:00 AM", "1:00 PM", "3:00 PM"] },
        { day: "Thursday", slots: ["10:00 AM", "2:00 PM", "4:00 PM", "6:00 PM"] },
        { day: "Friday", slots: ["10:00 AM", "11:00 AM", "2:00 PM"] },
    ],
    reviews_list: [
        { name: "Riya S.", rating: 5, text: "Dr. Sharma is incredibly empathetic and understanding. She helped me manage my exam anxiety effectively.", date: "2 weeks ago" },
        { name: "Aditya K.", rating: 5, text: "Best decision I made this year. The sessions are very structured and I can see real improvement.", date: "1 month ago" },
        { name: "Meena R.", rating: 4, text: "Very professional. Helped me work through my relationship stress during college.", date: "1 month ago" },
    ],
};

export default function CounselorProfilePage() {
    return (
        <div className="min-h-screen bg-surface-50">
            {/* Header */}
            <div className="bg-white border-b border-surface-200">
                <div className="container-custom py-8">
                    <div className="flex flex-col md:flex-row items-start gap-6">
                        {/* Avatar */}
                        <div className="w-24 h-24 rounded-2xl gradient-primary flex items-center justify-center text-white font-bold text-3xl flex-shrink-0 shadow-lg">
                            {counselor.image}
                        </div>

                        <div className="flex-1">
                            <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
                                <h1 className="text-2xl font-bold">{counselor.name}</h1>
                                <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                    Verified Professional
                                </span>
                            </div>
                            <p className="text-surface-500 mb-3">{counselor.title} • {counselor.experience} years experience</p>

                            <div className="flex flex-wrap items-center gap-4 text-sm">
                                <div className="flex items-center gap-1">
                                    <svg className="w-4 h-4 text-accent-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                    <span className="font-semibold">{counselor.rating}</span>
                                    <span className="text-surface-400">({counselor.reviews} reviews)</span>
                                </div>
                                <span className="text-surface-300">|</span>
                                <span className="text-surface-500">{counselor.totalSessions}+ sessions completed</span>
                                <span className="text-surface-300">|</span>
                                <span className="text-surface-500">🗣️ {counselor.languages.join(", ")}</span>
                            </div>
                        </div>

                        {/* Price & Book */}
                        <div className="bg-primary-50 rounded-2xl p-6 border border-primary-100 text-center min-w-[200px]">
                            <p className="text-sm text-surface-500 mb-1">Per Session</p>
                            <p className="text-3xl font-bold text-primary-700 mb-3">₹{counselor.price}</p>
                            <Link
                                href={`/booking/${counselor.id}`}
                                className="block w-full py-3 rounded-xl font-semibold text-sm text-white gradient-primary hover:opacity-90 transition-opacity shadow-md"
                            >
                                Book Session
                            </Link>
                            <p className="text-xs text-surface-400 mt-2">45-minute video call</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-custom py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* About */}
                        <section className="bg-white rounded-2xl border border-surface-200/50 p-6">
                            <h2 className="font-heading text-lg font-semibold mb-4">About</h2>
                            <p className="text-surface-600 text-sm leading-relaxed">{counselor.bio}</p>
                        </section>

                        {/* Specialties */}
                        <section className="bg-white rounded-2xl border border-surface-200/50 p-6">
                            <h2 className="font-heading text-lg font-semibold mb-4">Specialties</h2>
                            <div className="flex flex-wrap gap-2">
                                {counselor.specialties.map((s) => (
                                    <span key={s} className="px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-sm font-medium">
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </section>

                        {/* Qualifications */}
                        <section className="bg-white rounded-2xl border border-surface-200/50 p-6">
                            <h2 className="font-heading text-lg font-semibold mb-4">Qualifications</h2>
                            <ul className="space-y-2">
                                {counselor.qualifications.map((q, i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm text-surface-600">
                                        <svg className="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        {q}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Reviews */}
                        <section className="bg-white rounded-2xl border border-surface-200/50 p-6">
                            <h2 className="font-heading text-lg font-semibold mb-4">Student Reviews</h2>
                            <div className="space-y-4">
                                {counselor.reviews_list.map((review, i) => (
                                    <div key={i} className="pb-4 border-b border-surface-100 last:border-0 last:pb-0">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-xs font-bold">
                                                    {review.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium">{review.name}</p>
                                                    <p className="text-xs text-surface-400">{review.date}</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-0.5">
                                                {Array.from({ length: review.rating }).map((_, j) => (
                                                    <svg key={j} className="w-3.5 h-3.5 text-accent-400" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-sm text-surface-600 leading-relaxed">{review.text}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar - Availability */}
                    <aside>
                        <div className="bg-white rounded-2xl border border-surface-200/50 p-6 sticky top-24">
                            <h2 className="font-heading text-lg font-semibold mb-4">This Week&apos;s Availability</h2>
                            <div className="space-y-4">
                                {counselor.availability.map((day) => (
                                    <div key={day.day}>
                                        <p className="text-sm font-medium text-surface-700 mb-2">{day.day}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {day.slots.map((slot) => (
                                                <Link
                                                    key={slot}
                                                    href={`/booking/${counselor.id}`}
                                                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-primary-200 text-primary-700 hover:bg-primary-50 transition-colors"
                                                >
                                                    {slot}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
