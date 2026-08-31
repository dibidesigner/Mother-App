import { useState } from 'react';
import { User, ChevronDown, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLoginModal } from '../Context/LoginModalContext';
import { imageCollections } from '../assets/ImageCollection';
import Indianflag from '../Utils/IndiaFlag';



export default function Header() {
    const [activeNav, setActiveNav] = useState('Home');
    const [selectedLang, setSelectedLang] = useState('English');
    const [isLangOpen, setIsLangOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [fontSize, setFontSize] = useState<'normal' | 'large' | 'small'>('normal');

    const { openLoginModal } = useLoginModal();

    const navItems = [
        { label: 'Home', path: '/' },
        { label: 'Scheme', path: '/' },
        { label: 'Applications', path: '/' },
        { label: 'Dashboard', path: '/admin/dashboard' },
        { label: 'Resources', path: '/' },
        { label: 'Contact Us', path: '/' },
    ];

    const languages = ['English', 'ଓଡ଼ିଆ (Odia)', 'हिन्दी (Hindi)'];

    return (
        <header className="w-full font-sans select-none border-b border-gray-200 bg-white fixed z-40">
            {/* Top Bar */}
            <div className="bg-[#D61256] text-white text-xs py-1.5 px-6 md:px-16 lg:px-40 flex flex-wrap justify-between items-center tracking-wide font-medium">
                <div className="flex items-center space-x-2.5">
                    <span className="font-semibold">Government of Odisha</span>
                    <span className="opacity-60 font-light">|</span>
                    <span className="font-normal">Women & Child Development</span>
                </div>

                <div className="flex items-center space-x-3.5 text-[12px] mt-1 sm:mt-0">
                    <button className="hover:underline transition-all">Screen Reader</button>
                    <span className="opacity-60 font-light">|</span>

                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => setFontSize('large')}
                            className={`hover:text-gray-200 transition-colors font-bold ${fontSize === 'large' ? 'underline' : ''}`}
                            title="Increase Font Size"
                        >
                            A+
                        </button>
                        <span className="opacity-60 font-light">|</span>
                        <button
                            onClick={() => setFontSize('normal')}
                            className={`hover:text-gray-200 transition-colors font-bold ${fontSize === 'normal' ? 'underline' : ''}`}
                            title="Reset Font Size"
                        >
                            A
                        </button>
                        <span className="opacity-60 font-light">|</span>
                        <button
                            onClick={() => setFontSize('small')}
                            className={`hover:text-gray-200 transition-colors font-bold ${fontSize === 'small' ? 'underline' : ''}`}
                            title="Decrease Font Size"
                        >
                            A-
                        </button>
                    </div>
                    <span className="opacity-60 font-light">|</span>

                    <div className="relative">
                        <button
                            onClick={() => setIsLangOpen(!isLangOpen)}
                            className="flex items-center space-x-1 hover:text-gray-200 focus:outline-none"
                        >
                            <span>{selectedLang}</span>
                            <ChevronDown className="w-3.5 h-3.5" />
                        </button>

                        {isLangOpen && (
                            <div className="absolute right-0 mt-1 w-32 bg-white text-gray-800 rounded shadow-lg py-1 z-50 text-xs border border-gray-100">
                                {languages.map((lang) => (
                                    <button
                                        key={lang}
                                        onClick={() => {
                                            setSelectedLang(lang.split(' ')[0]);
                                            setIsLangOpen(false);
                                        }}
                                        className="block w-full text-left px-3 py-1.5 hover:bg-pink-50 hover:text-[#D61256]"
                                    >
                                        {lang}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <Indianflag />
                </div>
            </div>

            {/* Main Navbar */}
            <div className="w-full px-6 md:px-16 lg:px-40 py-3 flex items-center justify-between">
                <Link to="/" className="flex items-center space-x-3.5 group">
                    <img src={imageCollections.odishalogo} alt="Odisha Emblem" className="w-12 h-auto object-contain shrink-0" />
                    <div className="flex flex-col">
                        <h1 className="text-[#211860] font-extrabold text-xl leading-tight tracking-tight group-hover:text-[#D61256] transition-colors">
                            UNIFIED MOTHER APP
                        </h1>
                        <span className="text-[#E04D43] font-semibold text-xs tracking-wide">
                            Awesome 2.0
                        </span>
                    </div>
                </Link>

                <nav className="hidden md:flex items-center space-x-8 text-[15px]">
                    {navItems.map((item) => {
                        const isActive = activeNav === item.label;
                        return (
                            <Link
                                key={item.label}
                                to={item.path}
                                onClick={() => setActiveNav(item.label)}
                                className={`relative py-1 font-semibold transition-colors duration-150 cursor-pointer ${isActive
                                    ? 'text-[#E04D43]'
                                    : 'text-gray-800 hover:text-[#E04D43]'
                                    }`}
                            >
                                {item.label}
                                {isActive && (
                                    <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#E04D43] rounded-full" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                <div className="flex items-center">
                    <button
                        onClick={openLoginModal}
                        className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-[#D61256] via-[#A81165] to-[#7B1FA2] text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-sm hover:shadow-md hover:opacity-95 transition-all duration-200 cursor-pointer active:scale-95"
                    >
                        <User className="w-4 h-4 stroke-[2.2]" />
                        <span>Login/ Register</span>
                    </button>

                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 text-gray-700 hover:text-[#D61256] focus:outline-none cursor-pointer"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-4 space-y-2 shadow-lg">
                    {navItems.map((item) => {
                        const isActive = activeNav === item.label;
                        return (
                            <Link
                                key={item.label}
                                to={item.path}
                                onClick={() => {
                                    setActiveNav(item.label);
                                    setIsMobileMenuOpen(false);
                                }}
                                className={`block w-full px-3 py-2 rounded-md font-nunito font-extrabold transition-colors ${isActive
                                    ? 'bg-red-50 text-[#E04D43]'
                                    : 'text-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                    <div className="pt-2">
                        <button
                            onClick={() => {
                                setIsMobileMenuOpen(false);
                                openLoginModal();
                            }}
                            className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-[#D61256] to-[#7B1FA2] text-white px-5 py-2.5 rounded-full font-semibold text-sm cursor-pointer"
                        >
                            <User className="w-4 h-4 stroke-[2.2]" />
                            <span>Login/ Register</span>
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
}
