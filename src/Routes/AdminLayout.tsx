import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
    LayoutGrid,
    LayoutDashboard,
    Users,
    Shield,
    Lock,
    FileText,
    BarChart3,
    MessageSquare,
    HelpCircle,
    Settings,
    ChevronRight,
    Menu,
    Bell,
    ChevronDown
} from 'lucide-react';

// Seal of Odisha SVG
const OdishaSeal = () => (
    <svg className="w-8 h-8 shrink-0 text-white fill-current" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="32" fill="none" stroke="currentColor" strokeWidth="1" />
        <g transform="translate(36, 34) scale(0.48)" fill="currentColor">
            <path d="M 50 10 C 42 10 38 18 35 25 C 30 20 22 18 15 22 C 8 26 5 35 8 42 C 12 50 20 56 30 60 C 22 68 15 76 8 85 C 5 89 2 96 6 100 C 10 103 18 102 25 95 C 32 88 40 76 46 66 L 46 105 L 54 105 L 54 66 C 60 76 68 88 75 95 C 82 102 90 103 94 100 C 98 96 95 89 92 85 C 85 76 78 68 70 60 C 80 56 88 50 92 42 C 95 35 92 26 85 22 C 78 18 70 20 65 25 C 62 18 58 10 50 10 Z" />
            <circle cx="50" cy="36" r="10" />
        </g>
    </svg>
);

// Mother & Child Silhouette Watermark
const MotherChildSilhouette = ({ className }: { className?: string }) => (
    <svg className={`w-48 h-56 text-purple-400/20 fill-current pointer-events-none ${className || ''}`} viewBox="0 0 200 240">
        <circle cx="90" cy="50" r="22" />
        <path d="M90 75 C70 90 60 120 55 160 C50 190 45 240 45 240 L135 240 C135 210 125 170 115 130 C105 100 95 85 90 75 Z" />
        <circle cx="130" cy="130" r="14" />
        <path d="M130 148 C115 160 105 180 100 210 L160 210 C160 190 150 165 130 148 Z" />
    </svg>
);

export default function AdminLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const location = useLocation();

    const menuItems = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'User Management', path: '/admin/users', icon: Users, hasArrow: true },
        { name: 'Role Management', path: '/admin/roles', icon: Shield, hasArrow: true },
        { name: 'Permission Management', path: '/admin/permissions', icon: Lock, hasArrow: true },
        { name: 'Audit Logs', path: '/admin/audit', icon: FileText, hasArrow: true },
        { name: 'Reports', path: '/admin/reports', icon: BarChart3, hasArrow: true },
        { name: 'Communication', path: '/admin/communication', icon: MessageSquare, hasArrow: true },
        { name: 'Help & Support', path: '/admin/support', icon: HelpCircle, hasArrow: true },
        { name: 'System Settings', path: '/admin/settings', icon: Settings, hasArrow: true },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-[#F4F6F9] font-sans select-none">

            {/* ================= TOP HEADER BAR ================= */}
            <header className="h-16 bg-[#060F2B] text-white px-4 md:px-6 flex items-center justify-between sticky top-0 z-50 border-b border-white/10 shadow-md">
                <div className="flex items-center space-x-4">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="text-gray-300 hover:text-white p-1 rounded-lg focus:outline-none cursor-pointer"
                    >
                        <Menu className="w-6 h-6" />
                    </button>

                    <Link to="/" className="flex items-center space-x-3">
                        <OdishaSeal />
                        <div className="flex flex-col">
                            <h1 className="text-white font-extrabold text-base tracking-wider leading-none">
                                UNIFIED MOTHER APP
                            </h1>
                            <span className="text-[#E04D43] font-semibold text-[11px] tracking-wide">
                                Awesome 2.0
                            </span>
                        </div>
                    </Link>
                </div>

                <div className="flex items-center space-x-5">

                    <button className="relative text-gray-300 hover:text-white transition-colors cursor-pointer">
                        <Bell className="w-5 h-5" />
                        <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#D61256] text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-[#060F2B]">
                            5
                        </span>
                    </button>

                    <div className="flex items-center space-x-2.5 pl-3 border-l border-white/15 cursor-pointer">
                        <img
                            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80"
                            alt="Sushmita Das"
                            className="w-8 h-8 rounded-full object-cover border border-white/30"
                        />
                        <div className="hidden sm:flex items-center space-x-1 text-xs">
                            <span className="text-gray-300">Welcome,</span>
                            <span className="font-bold text-white">Sushmita Das</span>
                            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">

                {/* ================= LEFT SIDEBAR ================= */}
                <aside
                    className={`fixed md:relative inset-y-0 left-0 z-40 w-64 bg-[#071330] text-white transition-all duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:-translate-x-full md:w-0'
                        } flex flex-col justify-between shrink-0 shadow-xl overflow-hidden`}
                >
                    <div className="p-4 relative z-10">

                        <div className="flex items-center space-x-3 px-3 py-2 mb-4 text-[#F97316]">
                            <LayoutGrid className="w-6 h-6 text-[#F97316]" />
                            <span className="font-extrabold text-base tracking-widest text-white uppercase">
                                MENU
                            </span>
                        </div>

                        <nav className="space-y-1">
                            {menuItems.map((item) => {
                                const isActive = location.pathname === item.path || (item.name === 'Dashboard' && location.pathname === '/admin');
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.name}
                                        to={item.path}
                                        className={`flex items-center justify-between px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 ${isActive
                                            ? 'bg-[#2E2882] text-white font-bold shadow-md'
                                            : 'text-gray-300 hover:bg-white/10 hover:text-white'
                                            }`}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <Icon className="w-4 h-4 shrink-0" />
                                            <span>{item.name}</span>
                                        </div>
                                        {item.hasArrow && (
                                            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>


                    <div className="relative h-48 overflow-hidden pointer-events-none">
                        <MotherChildSilhouette className="absolute -bottom-4 -left-4 opacity-15" />
                    </div>
                </aside>

                {/* ================= MAIN CONTENT OUTLET ================= */}
                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 flex flex-col justify-between">
                    <Outlet />
                </main>

            </div>
        </div>
    );
}
