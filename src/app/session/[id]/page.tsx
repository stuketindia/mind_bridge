"use client";

import { useState } from "react";

export default function SessionPage() {
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [notes, setNotes] = useState("");
    const [showNotes, setShowNotes] = useState(false);

    return (
        <div className="h-screen bg-surface-900 flex flex-col">
            {/* Top Bar */}
            <div className="bg-surface-800 px-4 py-3 flex items-center justify-between border-b border-surface-700">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
                            <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
                            <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 .8 7.93" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-white text-sm font-medium">Session with Dr. Ananya Sharma</p>
                        <p className="text-surface-400 text-xs">🔒 End-to-end encrypted</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-red-400 text-sm font-medium flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                        42:15
                    </span>
                    <button
                        onClick={() => setShowNotes(!showNotes)}
                        className="p-2 rounded-lg bg-surface-700 hover:bg-surface-600 text-surface-300 transition-colors"
                    >
                        📝
                    </button>
                </div>
            </div>

            {/* Video Area */}
            <div className="flex-1 flex">
                <div className={`flex-1 flex items-center justify-center relative ${showNotes ? "lg:mr-80" : ""}`}>
                    {/* Counselor Video (main) */}
                    <div className="w-full h-full bg-surface-800 flex items-center justify-center">
                        <div className="text-center">
                            <div className="w-32 h-32 rounded-full gradient-primary flex items-center justify-center text-white text-5xl font-bold mx-auto mb-4">
                                AS
                            </div>
                            <p className="text-white text-lg font-medium">Dr. Ananya Sharma</p>
                            <p className="text-surface-400 text-sm">Video will appear here during live session</p>
                        </div>
                    </div>

                    {/* Self Video (pip) */}
                    <div className="absolute bottom-4 right-4 w-40 h-28 bg-surface-700 rounded-xl border-2 border-surface-600 flex items-center justify-center overflow-hidden shadow-lg">
                        <div className="text-center">
                            <div className="w-12 h-12 rounded-full bg-accent-500 flex items-center justify-center text-white font-bold mx-auto mb-1">
                                You
                            </div>
                            <p className="text-surface-400 text-xs">Your camera</p>
                        </div>
                    </div>
                </div>

                {/* Notes Panel */}
                {showNotes && (
                    <div className="hidden lg:block w-80 bg-surface-800 border-l border-surface-700 p-4">
                        <h3 className="text-white text-sm font-semibold mb-3">Session Notes</h3>
                        <p className="text-surface-400 text-xs mb-3">
                            Private notes — only you can see these
                        </p>
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Jot down thoughts, reflections, or key takeaways..."
                            className="w-full h-64 bg-surface-700 text-surface-200 text-sm rounded-xl p-3 outline-none resize-none border border-surface-600 focus:border-primary-500 placeholder:text-surface-500"
                        />
                        <button className="w-full mt-3 py-2 rounded-lg text-sm font-medium bg-primary-600 text-white hover:bg-primary-700 transition-colors">
                            Save Notes
                        </button>
                    </div>
                )}
            </div>

            {/* Controls Bar */}
            <div className="bg-surface-800 px-4 py-4 border-t border-surface-700">
                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={() => setIsMuted(!isMuted)}
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${isMuted ? "bg-red-500 text-white" : "bg-surface-700 text-surface-300 hover:bg-surface-600"
                            }`}
                    >
                        {isMuted ? "🔇" : "🎤"}
                    </button>
                    <button
                        onClick={() => setIsVideoOff(!isVideoOff)}
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${isVideoOff ? "bg-red-500 text-white" : "bg-surface-700 text-surface-300 hover:bg-surface-600"
                            }`}
                    >
                        {isVideoOff ? "📵" : "📹"}
                    </button>
                    <button className="w-12 h-12 rounded-full bg-surface-700 text-surface-300 hover:bg-surface-600 flex items-center justify-center transition-colors">
                        🖥️
                    </button>
                    <button className="w-14 h-14 rounded-full bg-red-500 text-white hover:bg-red-600 flex items-center justify-center transition-colors text-lg shadow-lg">
                        📞
                    </button>
                </div>
            </div>
        </div>
    );
}
