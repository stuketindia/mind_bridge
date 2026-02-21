import Link from "next/link";

const upcomingSessions = [
    {
        id: 1,
        counselor: "Dr. Ananya Sharma",
        date: "Feb 26, 2026",
        time: "3:00 PM",
        type: "Video Call",
        initials: "AS",
    },
];

const pastSessions = [
    {
        id: 2,
        counselor: "Dr. Ananya Sharma",
        date: "Feb 19, 2026",
        time: "2:00 PM",
        rating: 5,
        initials: "AS",
    },
    {
        id: 3,
        counselor: "Dr. Rajesh Menon",
        date: "Feb 12, 2026",
        time: "11:00 AM",
        rating: 4,
        initials: "RM",
    },
];

const moodData = [
    { day: "Mon", score: 6 },
    { day: "Tue", score: 5 },
    { day: "Wed", score: 7 },
    { day: "Thu", score: 6 },
    { day: "Fri", score: 8 },
    { day: "Sat", score: 7 },
    { day: "Sun", score: 8 },
];

export default function StudentDashboard() {
    return (
        <div className="min-h-screen bg-surface-50">
            <div className="container-custom py-8">
                {/* Welcome */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold mb-1">Welcome back, Riya 👋</h1>
                    <p className="text-surface-500">
                        Here&apos;s an overview of your mental wellness journey.
                    </p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: "Total Sessions", value: "12", icon: "🎥", color: "bg-primary-50 text-primary-700" },
                        { label: "This Month", value: "3", icon: "📅", color: "bg-blue-50 text-blue-700" },
                        { label: "Mood Score", value: "7.2", icon: "😊", color: "bg-green-50 text-green-700" },
                        { label: "Streak", value: "4 weeks", icon: "🔥", color: "bg-accent-50 text-accent-700" },
                    ].map((stat, i) => (
                        <div
                            key={i}
                            className="bg-white rounded-2xl border border-surface-200/50 p-5 hover:shadow-soft transition-shadow"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${stat.color}`}>
                                    {stat.icon}
                                </span>
                            </div>
                            <p className="text-2xl font-bold">{stat.value}</p>
                            <p className="text-sm text-surface-500">{stat.label}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Upcoming Sessions */}
                        <div className="bg-white rounded-2xl border border-surface-200/50 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="font-heading text-lg font-semibold">Upcoming Sessions</h2>
                                <Link href="/counselors" className="text-sm text-primary-600 font-medium hover:underline">
                                    Book New
                                </Link>
                            </div>
                            {upcomingSessions.length > 0 ? (
                                <div className="space-y-3">
                                    {upcomingSessions.map((session) => (
                                        <div
                                            key={session.id}
                                            className="flex items-center justify-between p-4 rounded-xl bg-primary-50/50 border border-primary-100"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-sm">
                                                    {session.initials}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-sm">{session.counselor}</p>
                                                    <p className="text-xs text-surface-500">
                                                        {session.date} at {session.time} • {session.type}
                                                    </p>
                                                </div>
                                            </div>
                                            <Link
                                                href={`/session/${session.id}`}
                                                className="px-4 py-2 rounded-lg text-sm font-medium gradient-primary text-white hover:opacity-90 transition-opacity"
                                            >
                                                Join
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <p className="text-surface-400 text-sm mb-3">No upcoming sessions</p>
                                    <Link href="/counselors" className="text-primary-600 text-sm font-medium hover:underline">
                                        Book your next session →
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Past Sessions */}
                        <div className="bg-white rounded-2xl border border-surface-200/50 p-6">
                            <h2 className="font-heading text-lg font-semibold mb-4">Past Sessions</h2>
                            <div className="space-y-3">
                                {pastSessions.map((session) => (
                                    <div
                                        key={session.id}
                                        className="flex items-center justify-between p-4 rounded-xl border border-surface-100 hover:bg-surface-50 transition-colors"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-surface-100 flex items-center justify-center text-surface-600 font-bold text-sm">
                                                {session.initials}
                                            </div>
                                            <div>
                                                <p className="font-medium text-sm">{session.counselor}</p>
                                                <p className="text-xs text-surface-500">
                                                    {session.date} at {session.time}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            {Array.from({ length: session.rating }).map((_, i) => (
                                                <svg key={i} className="w-3.5 h-3.5 text-accent-400" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="space-y-6">
                        {/* Mood Tracker */}
                        <div className="bg-white rounded-2xl border border-surface-200/50 p-6">
                            <h2 className="font-heading text-lg font-semibold mb-4">Mood This Week</h2>
                            <div className="flex items-end justify-between gap-2 h-32">
                                {moodData.map((d, i) => (
                                    <div key={i} className="flex flex-col items-center gap-1 flex-1">
                                        <div
                                            className="w-full rounded-t-lg gradient-primary transition-all"
                                            style={{ height: `${(d.score / 10) * 100}%` }}
                                        />
                                        <span className="text-xs text-surface-400">{d.day}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-surface-100">
                                <p className="text-sm text-surface-500">Average: <span className="font-semibold text-primary-600">6.7/10</span></p>
                                <p className="text-xs text-surface-400 mt-1">📈 Trending up from last week</p>
                            </div>
                        </div>

                        {/* Crisis Help */}
                        <div className="bg-red-50 rounded-2xl border border-red-100 p-6">
                            <h3 className="font-heading font-semibold text-red-800 mb-2">Need Immediate Help?</h3>
                            <p className="text-sm text-red-700 mb-3">
                                If you&apos;re in crisis, please reach out immediately:
                            </p>
                            <a
                                href="tel:9152987821"
                                className="block w-full py-2.5 rounded-xl text-center text-sm font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors"
                            >
                                📞 Call iCall: 9152987821
                            </a>
                            <p className="text-xs text-red-500 mt-2 text-center">24/7, Free & Confidential</p>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
