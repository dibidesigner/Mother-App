import React, { useState, useEffect } from 'react';
import { X, User, Lock, Eye, EyeOff, RotateCw, KeyRound, LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { imageCollections } from '../assets/ImageCollection';

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
    const [activeTab, setActiveTab] = useState<'citizen' | 'department'>('citizen');
    const [showPassword, setShowPassword] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [captchaInput, setCaptchaInput] = useState('');
    const [captchaCode, setCaptchaCode] = useState('7 KD 3 8');

    const navigate = useNavigate();

    // Generate random 5-character captcha code
    const generateCaptcha = () => {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let code = '';
        for (let i = 0; i < 5; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length)) + ' ';
        }
        setCaptchaCode(code.trim());
    };

    useEffect(() => {
        if (isOpen) {
            generateCaptcha();
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Save auth token
        localStorage.setItem('authToken', 'user_logged_in_token');
        onClose();
        if (activeTab === 'department') {
            navigate('/admin/dashboard');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none font-sans">
            {/* Modal Overlay Click Handler */}
            <div className="absolute inset-0" onClick={onClose}></div>

            {/* Modal Content Card */}
            <div className="relative z-10 bg-white rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden flex flex-col md:flex-row border border-white/20">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    aria-label="Close Modal"
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center absolute top-4 right-4 z-30 transition-colors cursor-pointer"
                >
                    <X className="w-4 h-4" />
                </button>

                {/* Left Side: Artwork & Illustration */}
                <div className="relative w-full md:w-5/12   flex flex-col items-center justify-end overflow-hidden shrink-0 min-h-[220px] md:min-h-[440px]">
                    <img src={imageCollections.tikimousi} className='w-full h-full' />
                </div>

                {/* Right Side: Login Form */}
                <div className="w-full md:w-7/12 p-6 sm:p-8 flex flex-col justify-center">
                    {/* Header */}
                    <div className="mb-5">
                        <h2 className="text-xl font-extrabold text-[#1E1B4B] leading-tight">
                            Login To
                        </h2>
                        <h2 className="text-xl font-extrabold text-[#1E1B4B] leading-tight">
                            Access Your Account
                        </h2>
                    </div>

                    {/* Login Tabs */}
                    <div className="flex items-center space-x-6 border-b border-gray-200 mb-6 pb-1">
                        <button
                            type="button"
                            onClick={() => setActiveTab('citizen')}
                            className={`relative pb-2 text-sm font-bold transition-colors cursor-pointer ${activeTab === 'citizen' ? 'text-[#D61256]' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            Citizen Login
                            {activeTab === 'citizen' && (
                                <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#D61256] rounded-full"></span>
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => setActiveTab('department')}
                            className={`relative pb-2 text-sm font-bold transition-colors cursor-pointer ${activeTab === 'department' ? 'text-[#D61256]' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            Department Login
                            {activeTab === 'department' && (
                                <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#D61256] rounded-full"></span>
                            )}
                        </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleLogin} className="space-y-3.5">
                        {/* Username */}
                        <div>
                            <div className="relative">
                                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    required
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Username"
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:border-[#D61256] focus:outline-none transition-all placeholder:text-gray-400"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <div className="relative">
                                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Password"
                                    className="w-full pl-10 pr-10 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:border-[#D61256] focus:outline-none transition-all placeholder:text-gray-400"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            <div className="flex justify-end mt-1">
                                <button
                                    type="button"
                                    className="text-[#D61256] text-[11px] font-bold hover:underline flex items-center space-x-1"
                                >
                                    <KeyRound className="w-3 h-3" />
                                    <span>Login With OTP</span>
                                </button>
                            </div>
                        </div>

                        {/* Captcha Section */}
                        <div className="flex items-center space-x-2 pt-1">
                            {/* Captcha Box */}
                            <div className="bg-gray-100 border border-gray-200 rounded-xl px-3 py-2 font-mono text-xs font-bold tracking-widest text-gray-800 select-none shadow-inner shrink-0 min-w-[90px] text-center">
                                {captchaCode}
                            </div>

                            {/* Captcha Input */}
                            <div className="relative flex-1">
                                <input
                                    type="text"
                                    required
                                    value={captchaInput}
                                    onChange={(e) => setCaptchaInput(e.target.value)}
                                    placeholder="Captcha Field"
                                    className="w-full pl-3 pr-8 py-2 bg-gray-50/50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:border-[#D61256] focus:outline-none transition-all placeholder:text-gray-400"
                                />
                                <button
                                    type="button"
                                    onClick={generateCaptcha}
                                    title="Refresh Captcha"
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#D61256] transition-colors"
                                >
                                    <RotateCw className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full py-3 bg-gradient-to-r from-[#D61256] via-[#C2185B] to-[#9D174D] text-white rounded-xl font-bold text-sm shadow-md hover:shadow-lg hover:opacity-95 transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer mt-4 active:scale-95"
                        >
                            <LogIn className="w-4 h-4" />
                            <span>Login</span>
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
}
