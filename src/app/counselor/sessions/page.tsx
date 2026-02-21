export default function CounselorSessionsPage() {
    const sessions = [
        { id: 1, student: "Riya S.", date: "Feb 26, 2026", time: "3:00 PM", status: "upcoming", notes: "Follow-up: Exam anxiety" },
        { id: 2, student: "Aditya K.", date: "Feb 26, 2026", time: "5:00 PM", status: "upcoming", notes: "First session" },
        { id: 3, student: "Meera P.", date: "Feb 27, 2026", time: "10:00 AM", status: "upcoming", notes: "Weekly check-in" },
        { id: 4, student: "Riya S.", date: "Feb 19, 2026", time: "2:00 PM", status: "completed", notes: "Discussed coping strategies" },
        { id: 5, student: "Suresh L.", date: "Feb 18, 2026", time: "4:00 PM", status: "completed", notes: "Relationship stress" },
        { id: 6, student: "Priyanka D.", date: "Feb 15, 2026", time: "11:00 AM", status: "cancelled", notes: "Student cancelled" },
    ];

    return (
        <div className="min-h-screen bg-surface-50">
            <div className="container-custom py-8">
                <h1 className="text-2xl font-bold mb-6">All Sessions</h1>

                {/* Filters */}
                <div className="flex flex-wrap gap-3 mb-6">
                    {["All", "Upcoming", "Completed", "Cancelled"].map((filter) => (
                        <button
                            key={filter}
                            className="px-4 py-2 text-sm font-medium rounded-xl border border-surface-200 text-surface-600 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50 transition-all"
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Sessions List */}
                <div className="bg-white rounded-2xl border border-surface-200/50 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-surface-50 border-b border-surface-200">
                                <tr>
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Student</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Date & Time</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Notes</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Status</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-100">
                                {sessions.map((session) => (
                                    <tr key={session.id} className="hover:bg-surface-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xs">
                                                    {session.student.charAt(0)}
                                                </div>
                                                <span className="text-sm font-medium">{session.student}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-surface-600">{session.date} at {session.time}</td>
                                        <td className="px-6 py-4 text-sm text-surface-500">{session.notes}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${session.status === "upcoming" ? "bg-blue-100 text-blue-700" :
                                                    session.status === "completed" ? "bg-green-100 text-green-700" :
                                                        "bg-red-100 text-red-700"
                                                }`}>
                                                {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {session.status === "upcoming" && (
                                                <button className="px-3 py-1.5 text-xs font-medium rounded-lg gradient-primary text-white hover:opacity-90 transition-opacity">
                                                    Start
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
