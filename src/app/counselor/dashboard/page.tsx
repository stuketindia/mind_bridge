import Link from "next/link";

const upcomingSessions = [
    { id: 1, student: "Riya S.", date: "Feb 26, 2026", time: "3:00 PM", type: "Video Call", notes: "Exam anxiety follow-up" },
    { id: 2, student: "Aditya K.", date: "Feb 26, 2026", time: "5:00 PM", type: "Video Call", notes: "First session" },
    { id: 3, student: "Meera P.", date: "Feb 27, 2026", time: "10:00 AM", type: "Video Call", notes: "Weekly check-in" },
];

const earningsData = {
    thisMonth: 12450,
    lastMonth: 9800,
    totalSessions: 42,
    pendingPayout: 4500,
};

export default function CounselorDashboard() {
    return (
        <div className="min-h-screen bg-surface-50">
            <div className="container-custom py-8">
                {/* Welcome */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold mb-1">Good Morning, Dr. Ananya 🌿</h1>
                    <p className="text-surface-500">You have {upcomingSessions.length} sessions scheduled this week.</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: "This Month", value: `₹${earningsData.thisMonth.toLocaleString("en-IN")}`, icon: "💰", color: "bg-green-50 text-green-700" },
                        { label: "Sessions Completed", value: earningsData.totalSessions.toString(), icon: "🎥", color: "bg-primary-50 text-primary-700" },
                        { label: "Avg Rating", value: "4.9", icon: "⭐", color: "bg-accent-50 text-accent-700" },
                        { label: "Pending Payout", value: `₹${earningsData.pendingPayout.toLocaleString("en-IN")}`, icon: "🏦", color: "bg-blue-50 text-blue-700" },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white rounded-2xl border border-surface-200/50 p-5 hover:shadow-soft transition-shadow">
                            <div className="flex items-center justify-between mb-3">
                                <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${stat.color}`}>{stat.icon}</span>
                            </div>
                            <p className="text-2xl font-bold">{stat.value}</p>
                            <p className="text-sm text-surface-500">{stat.label}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Sessions */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl border border-surface-200/50 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="font-heading text-lg font-semibold">Upcoming Sessions</h2>
                                <Link href="/counselor/sessions" className="text-sm text-primary-600 font-medium hover:underline">
                                    View All
                                </Link>
                            </div>
                            <div className="space-y-3">
                                {upcomingSessions.map((session) => (
                                    <div key={session.id} className="flex items-center justify-between p-4 rounded-xl border border-surface-100 hover:bg-surface-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm">
                                                {session.student.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-medium text-sm">{session.student}</p>
                                                <p className="text-xs text-surface-500">{session.date} at {session.time}</p>
                                                <p className="text-xs text-surface-400 mt-0.5">📝 {session.notes}</p>
                                            </div>
                                        </div>
                                        <Link
                                            href={`/session/${session.id}`}
                                            className="px-4 py-2 rounded-lg text-sm font-medium gradient-primary text-white hover:opacity-90 transition-opacity"
                                        >
                                            Start
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Availability Management */}
                        <div className="bg-white rounded-2xl border border-surface-200/50 p-6">
                            <h2 className="font-heading text-lg font-semibold mb-4">Weekly Availability</h2>
                            <div className="space-y-3">
                                {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => (
                                    <div key={day} className="flex items-center justify-between py-3 border-b border-surface-100 last:border-0">
                                        <span className="text-sm font-medium text-surface-700 w-24">{day}</span>
                                        <div className="flex flex-wrap gap-2 flex-1 justify-end">
                                            {["10:00", "11:00", "14:00", "16:00"].map((time) => (
                                                <span key={time} className="px-3 py-1 text-xs rounded-lg bg-primary-50 text-primary-700 font-medium">
                                                    {time}
                                                </span>
                                            ))}
                                        </div>
                                        <button className="ml-3 text-surface-400 hover:text-primary-600 transition-colors">
                                            ✏️
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="space-y-6">
                        {/* Profile Card */}
                        <div className="bg-white rounded-2xl border border-surface-200/50 p-6">
                            <div className="text-center mb-4">
                                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-white font-bold text-2xl mx-auto mb-3">
                                    AS
                                </div>
                                <p className="font-semibold">Dr. Ananya Sharma</p>
                                <p className="text-xs text-surface-500">Clinical Psychologist</p>
                            </div>
                            <Link href="/counselor/profile" className="block w-full py-2.5 rounded-xl text-center text-sm font-medium border border-surface-200 hover:bg-surface-50 transition-colors">
                                Edit Profile
                            </Link>
                        </div>

                        {/* Recent Reviews */}
                        <div className="bg-white rounded-2xl border border-surface-200/50 p-6">
                            <h3 className="font-heading font-semibold mb-4">Recent Reviews</h3>
                            <div className="space-y-4">
                                {[
                                    { name: "Riya S.", text: "Very helpful session!", rating: 5 },
                                    { name: "Aditya K.", text: "Great listener, thank you.", rating: 5 },
                                ].map((review, i) => (
                                    <div key={i} className="pb-3 border-b border-surface-100 last:border-0 last:pb-0">
                                        <div className="flex items-center gap-1 mb-1">
                                            {Array.from({ length: review.rating }).map((_, j) => (
                                                <svg key={j} className="w-3 h-3 text-accent-400" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            ))}
                                        </div>
                                        <p className="text-xs text-surface-600">&ldquo;{review.text}&rdquo;</p>
                                        <p className="text-xs text-surface-400 mt-1">— {review.name}</p>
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
