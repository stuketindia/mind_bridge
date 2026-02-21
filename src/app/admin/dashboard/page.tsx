export default function AdminDashboard() {
    const pendingVerifications = [
        { id: 1, name: "Dr. Kavita Reddy", qualification: "M.Phil Clinical Psychology", rciNumber: "B78901", appliedDate: "Feb 18, 2026" },
        { id: 2, name: "Rohit Bhatia", qualification: "MSc Counseling Psychology", rciNumber: "C45678", appliedDate: "Feb 17, 2026" },
    ];

    const platformStats = {
        totalStudents: 5243,
        totalCounselors: 127,
        activeSessions: 34,
        monthlyRevenue: 245000,
        sessionsThisMonth: 890,
        avgRating: 4.7,
    };

    return (
        <div className="min-h-screen bg-surface-50">
            <div className="container-custom py-8">
                <h1 className="text-2xl font-bold mb-2">Admin Dashboard</h1>
                <p className="text-surface-500 mb-8">Platform overview and management</p>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
                    {[
                        { label: "Students", value: platformStats.totalStudents.toLocaleString("en-IN"), icon: "🎓" },
                        { label: "Counselors", value: platformStats.totalCounselors.toString(), icon: "🩺" },
                        { label: "Active Now", value: platformStats.activeSessions.toString(), icon: "🟢" },
                        { label: "Revenue (MTD)", value: `₹${(platformStats.monthlyRevenue / 1000).toFixed(0)}K`, icon: "💰" },
                        { label: "Sessions (MTD)", value: platformStats.sessionsThisMonth.toString(), icon: "🎥" },
                        { label: "Avg Rating", value: platformStats.avgRating.toString(), icon: "⭐" },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white rounded-2xl border border-surface-200/50 p-4 text-center hover:shadow-soft transition-shadow">
                            <span className="text-2xl">{stat.icon}</span>
                            <p className="text-xl font-bold mt-1">{stat.value}</p>
                            <p className="text-xs text-surface-500">{stat.label}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Pending Verifications */}
                    <div className="bg-white rounded-2xl border border-surface-200/50 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-heading text-lg font-semibold">Pending Verifications</h2>
                            <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-accent-100 text-accent-700">
                                {pendingVerifications.length} pending
                            </span>
                        </div>
                        <div className="space-y-4">
                            {pendingVerifications.map((v) => (
                                <div key={v.id} className="p-4 rounded-xl border border-surface-100">
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <p className="font-medium text-sm">{v.name}</p>
                                            <p className="text-xs text-surface-500">{v.qualification}</p>
                                            <p className="text-xs text-surface-400">RCI: {v.rciNumber} • Applied: {v.appliedDate}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 mt-3">
                                        <button className="flex-1 py-2 rounded-lg text-xs font-semibold gradient-primary text-white hover:opacity-90 transition-opacity">
                                            ✅ Approve
                                        </button>
                                        <button className="flex-1 py-2 rounded-lg text-xs font-semibold bg-red-50 text-red-600 hover:bg-red-100 transition-colors">
                                            ❌ Reject
                                        </button>
                                        <button className="py-2 px-3 rounded-lg text-xs font-semibold bg-surface-100 text-surface-600 hover:bg-surface-200 transition-colors">
                                            View
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white rounded-2xl border border-surface-200/50 p-6">
                        <h2 className="font-heading text-lg font-semibold mb-4">Recent Activity</h2>
                        <div className="space-y-3">
                            {[
                                { action: "New session booked", detail: "Riya S. → Dr. Ananya Sharma", time: "5 min ago", icon: "🎥" },
                                { action: "Payment received", detail: "₹299 — Razorpay", time: "12 min ago", icon: "💳" },
                                { action: "New student signup", detail: "Arjun M. — IIT Delhi", time: "30 min ago", icon: "🎓" },
                                { action: "Review submitted", detail: "5★ — Dr. Rajesh Menon", time: "1 hour ago", icon: "⭐" },
                                { action: "Session completed", detail: "Meera P. → Dr. Ananya Sharma", time: "2 hours ago", icon: "✅" },
                                { action: "Counselor application", detail: "Dr. Kavita Reddy", time: "3 hours ago", icon: "📝" },
                            ].map((activity, i) => (
                                <div key={i} className="flex items-center gap-3 py-2 border-b border-surface-100 last:border-0">
                                    <span className="text-lg">{activity.icon}</span>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">{activity.action}</p>
                                        <p className="text-xs text-surface-500">{activity.detail}</p>
                                    </div>
                                    <span className="text-xs text-surface-400">{activity.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
