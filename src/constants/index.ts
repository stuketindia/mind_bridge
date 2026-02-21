export const APP_NAME = "MindBridge";
export const APP_DESCRIPTION = "Affordable mental health support for every Indian college student";

export const CRISIS_HELPLINES = [
    { name: "iCall", number: "9152987821", description: "Free counseling helpline" },
    { name: "Vandrevala Foundation", number: "18005990019", description: "24/7 mental health helpline" },
    { name: "NIMHANS", number: "08046110007", description: "National helpline" },
];

export const SPECIALTIES = [
    "Anxiety",
    "Depression",
    "Academic Stress",
    "Relationship Issues",
    "Self-esteem",
    "Trauma",
    "Career Anxiety",
    "Burnout",
    "Eating Disorders",
    "Social Anxiety",
    "Grief",
    "OCD",
    "PTSD",
    "Perfectionism",
    "Body Image",
    "Sleep Issues",
] as const;

export const LANGUAGES = [
    "English",
    "Hindi",
    "Tamil",
    "Telugu",
    "Bengali",
    "Kannada",
    "Malayalam",
    "Marathi",
    "Gujarati",
    "Punjabi",
    "Odia",
    "Urdu",
] as const;

export const PRICING = {
    FREE_SESSION_DURATION: 20, // minutes
    STANDARD_SESSION_DURATION: 45, // minutes
    MIN_PRICE: 199,
    MAX_PRICE: 999,
    PLATFORM_FEE_PERCENT: 0, // free for now
} as const;

export const SESSION_STATUS = {
    PENDING: "pending",
    CONFIRMED: "confirmed",
    COMPLETED: "completed",
    CANCELLED: "cancelled",
} as const;
