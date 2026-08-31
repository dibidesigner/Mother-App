import { imageCollections } from "../../assets/ImageCollection";

// Custom Step Icons
const CheckEligibilityIcon = () => (
    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center shadow-sm shrink-0">
        <svg className="w-8 h-8 text-purple-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <rect x="8" y="2" width="8" height="4" rx="1" ry="1" fill="#DDD6FE" />
            <polyline points="9 14 11 16 15 11" strokeWidth="2.5" />
        </svg>
    </div>
);

const ApplyOnlineOfflineIcon = () => (
    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-100 to-pink-50 flex items-center justify-center shadow-sm shrink-0">
        <svg className="w-8 h-8 text-[#D61256]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" fill="#FCE7F3" />
        </svg>
    </div>
);

const SubmitDocumentsIcon = () => (
    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center shadow-sm shrink-0">
        <svg className="w-8 h-8 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 14.89 12 7l8 7.89" strokeWidth="2.5" />
            <path d="M12 7v14" strokeWidth="2.5" />
            <path d="M20 21H4" strokeWidth="2" />
        </svg>
    </div>
);

const VerificationIcon = () => (
    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center shadow-sm shrink-0">
        <svg className="w-8 h-8 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="#DBEAFE" />
            <polyline points="9 12 11 14 15 10" strokeWidth="2.5" />
        </svg>
    </div>
);

const TrackApplicationIcon = () => (
    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center shadow-sm shrink-0">
        <svg className="w-8 h-8 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" fill="#D1FAE5" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
    </div>
);

const BenefitDisbursementIcon = () => (
    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-100 to-indigo-50 flex items-center justify-center shadow-sm shrink-0">
        <svg className="w-8 h-8 text-purple-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 11V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v5" />
            <path d="M6 16.5C6 15 7.5 14 9 14h6c1.5 0 3 1 3 2.5" />
            <text x="12" y="11" textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor" stroke="none">₹</text>
        </svg>
    </div>
);

// Steps Data Array
const steps = [
    {
        title: 'CHECK ELIGIBILITY',
        titleColor: 'text-[#4C1D95]',
        description: 'Ensure you meet the eligibility criteria for PMMVY-MAMATA Scheme',
        Icon: CheckEligibilityIcon,
    },
    {
        title: 'APPLY ONLINE/OFFLINE',
        titleColor: 'text-[#D61256]',
        description: 'Fill the application form online or offline at your nearest Anganwadi Centre /Department Office',
        Icon: ApplyOnlineOfflineIcon,
    },
    {
        title: 'SUBMIT DOCUMENTS',
        titleColor: 'text-[#EA580C]',
        description: 'Upload or submit the required documents along with the application form.',
        Icon: SubmitDocumentsIcon,
    },
    {
        title: 'VERIFICATION',
        titleColor: 'text-[#1D4ED8]',
        description: 'Your application and documents will be verified by the concerned department.',
        Icon: VerificationIcon,
    },
    {
        title: 'TRACK APPLICATION',
        titleColor: 'text-[#15803D]',
        description: 'Track the status of your application using your registration ID or mobile number',
        Icon: TrackApplicationIcon,
    },
    {
        title: 'BENEFIT DISBURSEMENT',
        titleColor: 'text-[#5B21B6]',
        description: 'Once approved, the maternity benefit will be disbursed to your bank account.',
        Icon: BenefitDisbursementIcon,
    },
];

export default function Applicationprocess() {
    return (
        <section className="relative w-full  py-28 px-6 md:px-16 lg:px-28 xl:px-40 select-none overflow-hidden font-sans">

            <div className="absolute inset-0 w-full h-full">
                <img
                    className="w-full h-full object-cover opacity-60"
                    src={imageCollections.applicationprocessbg}
                    alt="Application Process Background"
                />
            </div>


            {/* Content Container */}
            <div className="relative z-10 max-w-[1440px] mx-auto text-center">

                {/* Header */}
                <div className="mb-10">
                    <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-[#C2185B] via-[#D61256] to-[#6B21A8] bg-clip-text text-transparent">
                        Application Process
                    </h2>
                    <p className="text-gray-700 font-semibold text-sm md:text-base mt-2">
                        Explore our initiative for the welfare and empowerment of women and children.
                    </p>
                </div>

                {/* 6 Step Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-4 items-stretch">
                    {steps.map((step) => (
                        <div
                            key={step.title}
                            className="bg-white rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-300 border border-gray-100/80 flex flex-col items-center text-center justify-between group hover:-translate-y-1 cursor-pointer min-h-[260px]"
                        >
                            {/* Icon Top */}
                            <div className="pt-2">
                                <step.Icon />
                            </div>

                            {/* Title & Description */}
                            <div className="my-auto py-3">
                                <h3 className={`font-extrabold text-xs sm:text-[13px] tracking-tight uppercase leading-snug mb-2 ${step.titleColor}`}>
                                    {step.title}
                                </h3>
                                <p className="text-gray-600 text-xs leading-relaxed font-medium">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}