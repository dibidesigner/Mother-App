import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Save auth token
        localStorage.setItem('authToken', 'sample_auth_token_12345');
        // Redirect to admin dashboard
        navigate('/admin/dashboard');
    };

    return (
        <div className="min-h-[calc(100vh-140px)] pt-32 pb-16 flex items-center justify-center bg-gray-50 px-4 select-none font-sans">
            <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-8 space-y-6">
                <div className="text-center space-y-2">
                    <div className="w-14 h-14 rounded-full bg-pink-50 text-[#D61256] mx-auto flex items-center justify-center shadow-xs">
                        <ShieldCheck className="w-7 h-7" />
                    </div>
                    <h2 className="text-2xl font-extrabold text-[#211860]">
                        Login / Register
                    </h2>
                    <p className="text-gray-500 text-xs font-medium">
                        Access official portals & admin management dashboard
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5">
                            Email or Registration ID
                        </label>
                        <div className="relative">
                            <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@od.gov.in"
                                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:bg-white focus:border-[#D61256] focus:outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5">
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:bg-white focus:border-[#D61256] focus:outline-none transition-all"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-[#D61256] via-[#A81165] to-[#7B1FA2] text-white rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer active:scale-95"
                    >
                        Sign In to Portal
                    </button>
                </form>

                <div className="text-center pt-2">
                    <p className="text-xs text-gray-500">
                        Need assistance? <a href="#" className="text-[#D61256] font-bold hover:underline">Contact Support</a>
                    </p>
                </div>
            </div>
        </div>
    );
}
