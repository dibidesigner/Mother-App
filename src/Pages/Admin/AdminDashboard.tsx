import {
    Calendar,
    ChevronRight,
    UserCog,
    Database,
    Settings2,
    Users2,
    Building2,
    Sprout,
    ClipboardCheck,
    HeartHandshake
} from 'lucide-react';

// Custom SVG Icons
const MotherBabyIcon = () => (
    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="7" r="4" fill="currentColor" opacity="0.3" />
        <path d="M12 11c-4 0-7 2.5-7 6v1h14v-1c0-3.5-3-6-7-6z" />
        <circle cx="16" cy="13" r="2.5" />
    </svg>
);

const RupeeIcon = () => (
    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3h12M6 8h12M6 13h7M6 18l7-5M13 13c3 0 5-2 5-5" />
    </svg>
);

// Admin Module Cards Data
const adminModules = [
    {
        title: 'Administrator',
        description: 'Manage system administrators and their access',
        icon: UserCog,
        iconBg: 'bg-purple-100 text-purple-600',
        borderColor: 'border-l-4 border-l-purple-500 border-t-4 border-t-purple-500',
        arrowColor: 'text-purple-600 border-purple-200 hover:bg-purple-50',
    },
    {
        title: 'Master Repository',
        description: 'Manage master data and reference information',
        icon: Database,
        iconBg: 'bg-blue-100 text-blue-600',
        borderColor: 'border-l-4 border-l-blue-500 border-t-4 border-t-blue-500',
        arrowColor: 'text-blue-600 border-blue-200 hover:bg-blue-50',
    },
    {
        title: 'Scheme Config',
        description: 'Configure schemes and business rules',
        icon: Settings2,
        iconBg: 'bg-teal-100 text-teal-600',
        borderColor: 'border-l-4 border-l-teal-500 border-t-4 border-t-teal-500',
        arrowColor: 'text-teal-600 border-teal-200 hover:bg-teal-50',
    },
    {
        title: 'Beneficiary Repository',
        description: 'Manage beneficiary data and documents',
        icon: Users2,
        iconBg: 'bg-orange-100 text-orange-600',
        borderColor: 'border-l-4 border-l-orange-500 border-t-4 border-t-orange-500',
        arrowColor: 'text-orange-600 border-orange-200 hover:bg-orange-50',
    },
];

// Schemes Data
const schemesList = [
    {
        title: 'MAMATA-PMMVY',
        description: 'Support for maternal and child health & nutrition',
        Icon: MotherBabyIcon,
        iconBg: 'bg-pink-500',
        waveGradient: 'from-pink-500 to-rose-600',
    },
    {
        title: 'Infrastructure -Awesome',
        description: 'Development of infrastructure for better services',
        Icon: Building2,
        iconBg: 'bg-blue-500',
        waveGradient: 'from-blue-500 to-indigo-600',
    },
    {
        title: 'UNNATI-Nutrition',
        description: 'Nutrition for a healthier future',
        Icon: Sprout,
        iconBg: 'bg-emerald-500',
        waveGradient: 'from-emerald-500 to-green-600',
    },
    {
        title: 'e-Manadeya',
        description: 'Financial support for digital empowerment',
        Icon: RupeeIcon,
        iconBg: 'bg-amber-500',
        waveGradient: 'from-amber-500 to-orange-600',
    },
    {
        title: 'Inspection',
        description: 'Monitoring and quality assurance',
        Icon: ClipboardCheck,
        iconBg: 'bg-purple-600',
        waveGradient: 'from-purple-600 to-indigo-700',
    },
    {
        title: 'Malati Devi',
        description: 'Empowering women and children',
        Icon: HeartHandshake,
        iconBg: 'bg-teal-500',
        waveGradient: 'from-teal-500 to-cyan-600',
    },
];

export default function AdminDashboard() {
    return (
        <div className="space-y-8 select-none font-sans">
            {/* Top Welcome Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-extrabold text-[#1E1B4B] tracking-tight flex items-center space-x-2">
                        <span>Welcome back, Sushmita Das</span>
                        <span className="text-xl">👋</span>
                    </h2>
                    <p className="text-gray-500 text-xs sm:text-sm font-medium mt-1">
                        Here's what's happening with Unified Mother App today.
                    </p>
                </div>

                {/* Date Pill Button */}
                <div className="bg-white px-4 py-2 rounded-xl shadow-xs border border-gray-200/80 flex items-center space-x-2 text-xs font-semibold text-gray-700 self-start sm:self-auto">
                    <Calendar className="w-4 h-4 text-purple-600" />
                    <span>28 May 2025, Wednesday</span>
                </div>
            </div>

            {/* ================= SECTION 1: SYSTEM ADMINISTRATION ================= */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center space-x-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-purple-600"></span>
                            <h3 className="text-lg font-bold text-[#1E1B4B] tracking-tight">
                                System Administration
                            </h3>
                        </div>
                        <p className="text-xs text-gray-500 font-medium pl-4 mt-0.5">
                            Manage users, roles, configurations and master data
                        </p>
                    </div>

                    <a href="#" className="text-xs font-bold text-[#1E1B4B] hover:text-purple-700 flex items-center space-x-1">
                        <span>View All</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                </div>

                {/* 4 Admin Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {adminModules.map((module) => {
                        const Icon = module.icon;
                        return (
                            <div
                                key={module.title}
                                className={`bg-white rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between relative overflow-hidden group cursor-pointer ${module.borderColor}`}
                            >
                                <div>
                                    <div className={`w-12 h-12 rounded-full ${module.iconBg} flex items-center justify-center mb-4`}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <h4 className="font-extrabold text-sm text-gray-900 leading-tight mb-1 group-hover:text-purple-700 transition-colors">
                                        {module.title}
                                    </h4>
                                    <p className="text-gray-500 text-xs leading-relaxed font-medium">
                                        {module.description}
                                    </p>
                                </div>

                                <div className="flex justify-end pt-4">
                                    <div className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all ${module.arrowColor}`}>
                                        <ChevronRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* ================= SECTION 2: SCHEMES OVERVIEW ================= */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center space-x-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-purple-600"></span>
                            <h3 className="text-lg font-bold text-[#1E1B4B] tracking-tight">
                                Schemes Overview
                            </h3>
                        </div>
                        <p className="text-xs text-gray-500 font-medium pl-4 mt-0.5">
                            Access and manage all schemes from here
                        </p>
                    </div>

                    <a href="#" className="text-xs font-bold text-[#1E1B4B] hover:text-purple-700 flex items-center space-x-1">
                        <span>View All</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                </div>

                {/* 6 Scheme Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {schemesList.map((scheme) => {
                        const Icon = scheme.Icon;
                        return (
                            <div
                                key={scheme.title}
                                className="bg-white rounded-2xl p-4 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between items-center text-center relative overflow-hidden group cursor-pointer border border-gray-100 min-h-[230px]"
                            >
                                {/* Top Content */}
                                <div className="flex flex-col items-center">
                                    <div className={`w-14 h-14 rounded-full ${scheme.iconBg} flex items-center justify-center mb-3 shadow-md`}>
                                        <Icon />
                                    </div>
                                    <h4 className="font-extrabold text-xs text-gray-900 leading-tight mb-1.5 group-hover:text-purple-700 transition-colors">
                                        {scheme.title}
                                    </h4>
                                    <p className="text-gray-500 text-[11px] leading-relaxed font-medium px-1">
                                        {scheme.description}
                                    </p>
                                </div>

                                {/* Bottom Wave Accent & Action Arrow */}
                                <div className="w-full mt-3 pt-2">
                                    <div className={`w-full py-1.5 rounded-xl bg-gradient-to-r ${scheme.waveGradient} text-white flex items-center justify-center shadow-xs transition-transform group-hover:scale-105`}>
                                        <ChevronRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Bottom Copyright & Policy Footer */}
            <div className="pt-6 border-t border-gray-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-medium space-y-2 sm:space-y-0">
                <div>
                    © 2025 Unified Mother App. All rights reserved.
                </div>
                <div className="flex items-center space-x-3 text-xs">
                    <a href="#" className="hover:text-gray-800 transition-colors">Privacy Policy</a>
                    <span className="text-gray-300">|</span>
                    <a href="#" className="hover:text-gray-800 transition-colors">Terms of Use</a>
                    <span className="text-gray-300">|</span>
                    <a href="#" className="hover:text-gray-800 transition-colors">Accessibility Statement</a>
                </div>
            </div>
        </div>
    );
}
