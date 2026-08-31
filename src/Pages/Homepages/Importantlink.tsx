import { imageCollections } from "../../assets/ImageCollection";
import {
    FileText,
    HelpCircle,
    Download,
    Megaphone,
    PhoneCall,
    Globe,
    Handshake,
    Landmark,
    ArrowRight
} from "lucide-react";

// Links Data List using Lucide React Icons
const importantLinks = [
    {
        title: 'Scheme Guidelines',
        subtitle: 'View detailed guidelines and eligibility',
        Icon: FileText,
        iconBg: 'bg-pink-50 text-pink-500',
        arrowColor: 'text-pink-500',
    },
    {
        title: 'FAQs',
        subtitle: 'Find answers to common questions',
        Icon: HelpCircle,
        iconBg: 'bg-purple-50 text-purple-500',
        arrowColor: 'text-purple-500',
    },
    {
        title: 'Download Form',
        subtitle: 'Download application forms and related formats',
        Icon: Download,
        iconBg: 'bg-orange-50 text-orange-500',
        arrowColor: 'text-orange-500',
    },
    {
        title: 'Notices & Circulars',
        subtitle: 'Check latest notices and official circulars',
        Icon: Megaphone,
        iconBg: 'bg-sky-50 text-sky-500',
        arrowColor: 'text-sky-500',
    },
    {
        title: 'Helpline Numbers',
        subtitle: 'Contact helpline for assistance and support',
        Icon: PhoneCall,
        iconBg: 'bg-emerald-50 text-emerald-500',
        arrowColor: 'text-emerald-500',
    },
    {
        title: 'Official Websites',
        subtitle: 'Visit official websites for more information',
        Icon: Globe,
        iconBg: 'bg-violet-50 text-violet-500',
        arrowColor: 'text-violet-500',
    },
    {
        title: 'Partner Organisations',
        subtitle: 'Information about our partner organisations',
        Icon: Handshake,
        iconBg: 'bg-rose-50 text-rose-500',
        arrowColor: 'text-rose-500',
    },
    {
        title: 'RTI Information',
        subtitle: 'Right to Information related resources',
        Icon: Landmark,
        iconBg: 'bg-amber-50 text-amber-600',
        arrowColor: 'text-orange-500',
    },
];

export default function Importantlink() {
    return (
        <section className="relative w-full py-24 px-6 md:px-16 lg:px-28 xl:px-40 select-none overflow-hidden font-sans">
            <div className="absolute inset-0 w-full h-full lg:block hidden">
                <img
                    className="w-full object-cover"
                    src={imageCollections.importantlinkbg}
                    alt="Important Links Background"
                />
            </div>
            {/* Container Content */}
            <div className="relative z-10 max-w-6xl mx-auto">

                <div className="mb-8">
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                        <span className="text-heading-dark">IMPORTANT </span>
                        <span className="text-brand-primary">LINKS</span>
                    </h2>
                    <p className="text-gray-700 font-semibold text-sm md:text-[15px] mt-1">
                        Quick access to important resources and services available for you
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
                    {importantLinks.map((link) => {
                        const Icon = link.Icon;
                        return (
                            <a
                                key={link.title}
                                href="#"
                                className="bg-white rounded-2xl p-4 sm:p-4.5 shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-between border border-purple-100/60 cursor-pointer group hover:-translate-y-0.5"
                            >
                                <div className="flex items-center space-x-3.5">
                                    <div className={`w-10 h-10 rounded-full ${link.iconBg} flex items-center justify-center shrink-0`}>
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <h3 className="text-gray-900 font-bold text-sm sm:text-[15px] group-hover:text-brand-primary transition-colors leading-tight">
                                            {link.title}
                                        </h3>
                                        <p className="text-gray-500 text-xs mt-0.5 leading-snug font-medium">
                                            {link.subtitle}
                                        </p>
                                    </div>
                                </div>
                                <ArrowRight className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${link.arrowColor}`} />
                            </a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}