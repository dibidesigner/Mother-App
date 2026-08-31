import { MapPin, Phone, Mail } from 'lucide-react';
import { imageCollections } from '../assets/ImageCollection';

const FacebookIcon = () => (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
);

const XIcon = () => (
    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const YoutubeIcon = () => (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
);

const InstagramIcon = () => (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
);

const HandPointerIcon = () => (
    <svg className="w-4 h-4 text-white/80 shrink-0 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 9l3 3m0 0l-3 3m3-3H8a4 4 0 0 1-4-4V8" />
    </svg>
);

export default function Footer() {
    return (
        <footer className="relative w-full bg-[#071633] text-white overflow-hidden flex flex-col items-center select-none font-sans px-4 md:px-16 lg:px-28 xl:px-40 lg:py-8">
            <div className="relative z-10 py-10 w-full">
                <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 justify-items-center">
                    <div className="flex flex-col justify-between pr-0 lg:pr-8">
                        <div>
                            <div className="flex items-start space-x-3.5">
                                <img src={imageCollections.odishalogo} alt="Odisha Emblem" className="w-12 h-auto object-contain shrink-0 brightness-0 invert" />
                                <div className="flex flex-col pt-0.5">
                                    <h2 className="text-white font-extrabold text-xl tracking-wider uppercase leading-tight">
                                        MOTHER APP
                                    </h2>
                                    <p className="text-white/85 text-[13px] leading-snug mt-1 font-medium">
                                        Women & Child development<br />
                                        Department,<br />
                                        Government of Odisha
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center space-x-3 mt-6 lg:mt-8">
                            <a
                                href="#"
                                aria-label="Facebook"
                                className="w-8 h-8 rounded-full border border-white/35 flex items-center justify-center text-white hover:bg-white/15 hover:border-white transition-all"
                            >
                                <FacebookIcon />
                            </a>
                            <a
                                href="#"
                                aria-label="X (Twitter)"
                                className="w-8 h-8 rounded-full border border-white/35 flex items-center justify-center text-white hover:bg-white/15 hover:border-white transition-all"
                            >
                                <XIcon />
                            </a>
                            <a
                                href="#"
                                aria-label="YouTube"
                                className="w-8 h-8 rounded-full border border-white/35 flex items-center justify-center text-white hover:bg-white/15 hover:border-white transition-all"
                            >
                                <YoutubeIcon />
                            </a>
                            <a
                                href="#"
                                aria-label="Instagram"
                                className="w-8 h-8 rounded-full border border-white/35 flex items-center justify-center text-white hover:bg-white/15 hover:border-white transition-all"
                            >
                                <InstagramIcon />
                            </a>
                        </div>
                    </div>

                    <div className="border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:px-8">
                        <h3 className="text-white font-bold text-base mb-4 tracking-wide">
                            Important Links
                        </h3>
                        <ul className="space-y-2.5 text-xs text-white/90 font-medium">
                            <li>
                                <a href="#" className="flex items-center hover:text-white transition-colors group">
                                    <HandPointerIcon />
                                    <span className="group-hover:underline">Odisha Government</span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center hover:text-white transition-colors group">
                                    <HandPointerIcon />
                                    <span className="group-hover:underline">Women & Child Development</span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center hover:text-white transition-colors group">
                                    <HandPointerIcon />
                                    <span className="group-hover:underline">E - District Odisha</span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center hover:text-white transition-colors group">
                                    <HandPointerIcon />
                                    <span className="group-hover:underline">National Portal</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Contact Us */}
                    <div className="border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:px-8">
                        <h3 className="text-white font-bold text-base mb-4 tracking-wide">
                            Contact Us
                        </h3>
                        <div className="space-y-3.5 text-xs text-white/90 font-medium">
                            <div className="flex items-start space-x-2.5">
                                <MapPin className="w-4 h-4 text-white/80 shrink-0 mt-0.5" />
                                <div className="leading-relaxed">
                                    <p>Department Of Women & Child Development</p>
                                    <p>Odisha State Secretariat, Sachivalaya Marg,</p>
                                    <p>Unit-2, Bhubaneswar, Odisha, 751001</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2.5">
                                <Phone className="w-4 h-4 text-white/80 shrink-0" />
                                <p>(0674)2536775 (O)</p>
                            </div>
                            <div className="flex items-center space-x-2.5">
                                <Mail className="w-4 h-4 text-white/80 shrink-0" />
                                <a href="mailto:motherapp@od.gov.in" className="hover:underline">
                                    motherapp@od.gov.in
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-8 flex items-center justify-start lg:justify-end">
                        <img src={imageCollections.QRCodeimage} alt="QR Code App Download" className='h-auto w-[230px]' />
                    </div>
                </div>
            </div>

            <div className="relative z-10 border-t border-white/15 w-full">
                <div className="w-full py-4 flex flex-col md:flex-row items-center justify-between text-xs text-white/85 space-y-3 md:space-y-0 font-medium">
                    <div>
                        © 2026 Women & Child Development Department, Government of Odisha, All Rights Reserved
                    </div>
                    <div className="flex items-center space-x-3 text-xs">
                        <a href="#" className="hover:text-white transition-colors">Term of Use</a>
                        <span className="text-white/35 font-light">|</span>
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <span className="text-white/35 font-light">|</span>
                        <a href="#" className="hover:text-white transition-colors">Accessibility Statement</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}