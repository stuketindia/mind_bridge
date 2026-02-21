export default function CounselorProfilePage() {
    return (
        <div className="min-h-screen bg-surface-50">
            <div className="container-custom py-8">
                <h1 className="text-2xl font-bold mb-6">Edit Profile</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Form */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl border border-surface-200/50 p-6">
                            <h2 className="font-heading text-lg font-semibold mb-4">Personal Information</h2>
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-surface-700 mb-1.5">Full Name</label>
                                        <input type="text" defaultValue="Dr. Ananya Sharma" className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-surface-700 mb-1.5">Title</label>
                                        <input type="text" defaultValue="Clinical Psychologist" className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Bio</label>
                                    <textarea rows={4} defaultValue="I'm a clinical psychologist with 8 years of experience..." className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none resize-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Specialties (comma separated)</label>
                                    <input type="text" defaultValue="Anxiety, Depression, Academic Stress" className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-surface-700 mb-1.5">Languages</label>
                                        <input type="text" defaultValue="English, Hindi" className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-surface-700 mb-1.5">Session Rate (₹)</label>
                                        <input type="number" defaultValue={299} className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-surface-200/50 p-6">
                            <h2 className="font-heading text-lg font-semibold mb-4">Credentials</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Qualifications</label>
                                    <input type="text" defaultValue="M.Phil Clinical Psychology - NIMHANS" className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">RCI Registration Number</label>
                                    <input type="text" defaultValue="A12345" className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Years of Experience</label>
                                    <input type="number" defaultValue={8} className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm outline-none" />
                                </div>
                            </div>
                        </div>

                        <button className="w-full py-3 rounded-xl font-semibold text-sm text-white gradient-primary hover:opacity-90 transition-opacity shadow-md">
                            Save Changes
                        </button>
                    </div>

                    {/* Preview */}
                    <aside>
                        <div className="bg-white rounded-2xl border border-surface-200/50 p-6 sticky top-24">
                            <h3 className="font-heading font-semibold mb-4">Profile Preview</h3>
                            <div className="text-center mb-4">
                                <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center text-white font-bold text-3xl mx-auto mb-3">
                                    AS
                                </div>
                                <p className="font-semibold">Dr. Ananya Sharma</p>
                                <p className="text-xs text-surface-500">Clinical Psychologist</p>
                                <div className="flex items-center justify-center gap-1 mt-2">
                                    <svg className="w-3.5 h-3.5 text-accent-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                    <span className="text-sm font-medium">4.9</span>
                                    <span className="text-xs text-surface-400">(127)</span>
                                </div>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-bold text-primary-700">₹299</p>
                                <p className="text-xs text-surface-400">per session</p>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
