import Link from "next/link";

const counselors = [
    {
        id: 1,
        name: "Dr. Ananya Sharma",
        title: "Clinical Psychologist",
        specialties: ["Anxiety", "Depression", "Academic Stress"],
        languages: ["English", "Hindi"],
        experience: 8,
        rating: 4.9,
        reviews: 127,
        price: 299,
        available: true,
        image: "AS",
    },
    {
        id: 2,
        name: "Dr. Rajesh Menon",
        title: "Counseling Psychologist",
        specialties: ["Relationship Issues", "Self-esteem", "Career Anxiety"],
        languages: ["English", "Malayalam", "Hindi"],
        experience: 12,
        rating: 4.8,
        reviews: 203,
        price: 399,
        available: true,
        image: "RM",
    },
    {
        id: 3,
        name: "Priya Nair",
        title: "Psychotherapist",
        specialties: ["Trauma", "PTSD", "Grief"],
        languages: ["English", "Tamil"],
        experience: 6,
        rating: 4.9,
        reviews: 89,
        price: 249,
        available: false,
        image: "PN",
    },
    {
        id: 4,
        name: "Dr. Vikram Patel",
        title: "Psychiatrist",
        specialties: ["Severe Depression", "Bipolar", "OCD"],
        languages: ["English", "Hindi", "Gujarati"],
        experience: 15,
        rating: 4.7,
        reviews: 312,
        price: 499,
        available: true,
        image: "VP",
    },
    {
        id: 5,
        name: "Sneha Iyer",
        title: "Art Therapist",
        specialties: ["Creative Expression", "Anxiety", "Body Image"],
        languages: ["English", "Kannada"],
        experience: 4,
        rating: 4.9,
        reviews: 56,
        price: 199,
        available: true,
        image: "SI",
    },
    {
        id: 6,
        name: "Dr. Meera Krishnan",
        title: "Clinical Psychologist",
        specialties: ["Eating Disorders", "Perfectionism", "Burnout"],
        languages: ["English", "Telugu", "Hindi"],
        experience: 10,
        rating: 4.8,
        reviews: 178,
        price: 349,
        available: true,
        image: "MK",
    },
];

const specialties = [
    "All",
    "Anxiety",
    "Depression",
    "Academic Stress",
    "Relationship Issues",
    "Self-esteem",
    "Trauma",
    "Career Anxiety",
    "Burnout",
];

export default function CounselorsPage() {
    return (
        <div className="min-h-screen bg-surface-50">
            {/* Header */}
            <div className="bg-white border-b border-surface-200">
                <div className="container-custom py-8">
                    <h1 className="text-3xl font-bold mb-2">Find Your Counselor</h1>
                    <p className="text-surface-500">
                        Browse verified mental health professionals who understand student life
                    </p>
                </div>
            </div>

            <div className="container-custom py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters Sidebar */}
                    <aside className="lg:w-64 flex-shrink-0">
                        <div className="bg-white rounded-2xl border border-surface-200/50 p-6 sticky top-24">
                            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-surface-500 mb-4">
                                Filters
                            </h3>

                            {/* Search */}
                            <div className="mb-6">
                                <input
                                    type="text"
                                    placeholder="Search counselors..."
                                    className="w-full px-4 py-2.5 rounded-xl border border-surface-200 text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none"
                                />
                            </div>

                            {/* Specialty */}
                            <div className="mb-6">
                                <h4 className="text-sm font-medium text-surface-700 mb-3">Specialty</h4>
                                <div className="flex flex-wrap gap-2">
                                    {specialties.map((specialty) => (
                                        <button
                                            key={specialty}
                                            className="px-3 py-1.5 text-xs font-medium rounded-full border border-surface-200 text-surface-600 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50 transition-all"
                                        >
                                            {specialty}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Language */}
                            <div className="mb-6">
                                <h4 className="text-sm font-medium text-surface-700 mb-3">Language</h4>
                                <div className="space-y-2">
                                    {["English", "Hindi", "Tamil", "Telugu", "Bengali", "Kannada"].map((lang) => (
                                        <label key={lang} className="flex items-center gap-2 text-sm text-surface-600">
                                            <input type="checkbox" className="rounded border-surface-300 text-primary-600 focus:ring-primary-500" />
                                            {lang}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Price Range */}
                            <div>
                                <h4 className="text-sm font-medium text-surface-700 mb-3">Price Range</h4>
                                <div className="space-y-2">
                                    {["Under ₹200", "₹200 - ₹400", "₹400+"].map((range) => (
                                        <label key={range} className="flex items-center gap-2 text-sm text-surface-600">
                                            <input type="radio" name="price" className="border-surface-300 text-primary-600 focus:ring-primary-500" />
                                            {range}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Counselor Cards */}
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-sm text-surface-500">
                                <span className="font-semibold text-surface-700">{counselors.length}</span> counselors available
                            </p>
                            <select className="px-3 py-2 text-sm rounded-xl border border-surface-200 bg-white outline-none">
                                <option>Sort: Recommended</option>
                                <option>Price: Low to High</option>
                                <option>Rating: High to Low</option>
                                <option>Experience</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {counselors.map((counselor) => (
                                <Link
                                    key={counselor.id}
                                    href={`/counselors/${counselor.id}`}
                                    className="group bg-white rounded-2xl border border-surface-200/50 p-6 hover:shadow-soft hover:border-primary-200 transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    <div className="flex items-start gap-4">
                                        {/* Avatar */}
                                        <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                                            {counselor.image}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-2">
                                                <div>
                                                    <h3 className="font-semibold text-surface-900 group-hover:text-primary-700 transition-colors">
                                                        {counselor.name}
                                                    </h3>
                                                    <p className="text-xs text-surface-500">{counselor.title}</p>
                                                </div>
                                                {counselor.available ? (
                                                    <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-green-100 text-green-700">
                                                        Available
                                                    </span>
                                                ) : (
                                                    <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-surface-100 text-surface-500">
                                                        Busy
                                                    </span>
                                                )}
                                            </div>

                                            {/* Rating */}
                                            <div className="flex items-center gap-1 mt-2">
                                                <svg className="w-3.5 h-3.5 text-accent-400" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                                <span className="text-sm font-semibold text-surface-800">{counselor.rating}</span>
                                                <span className="text-xs text-surface-400">({counselor.reviews} reviews)</span>
                                                <span className="text-xs text-surface-300 mx-1">•</span>
                                                <span className="text-xs text-surface-500">{counselor.experience} yrs exp</span>
                                            </div>

                                            {/* Specialties */}
                                            <div className="flex flex-wrap gap-1.5 mt-3">
                                                {counselor.specialties.map((s) => (
                                                    <span key={s} className="px-2 py-0.5 text-xs rounded-full bg-primary-50 text-primary-700">
                                                        {s}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Languages & Price */}
                                            <div className="flex items-center justify-between mt-4 pt-3 border-t border-surface-100">
                                                <span className="text-xs text-surface-500">
                                                    🗣️ {counselor.languages.join(", ")}
                                                </span>
                                                <span className="text-sm font-bold text-primary-600">
                                                    ₹{counselor.price}<span className="text-xs font-normal text-surface-400">/session</span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
