import { imageCollections } from "../../assets/ImageCollection";

// Custom Briefcase / Scheme Bag Icon SVG
const BriefcaseIcon = () => (
    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <circle cx="12" cy="14" r="1.5" fill="currentColor" stroke="none" />
    </svg>
);

const ArrowRightIcon = ({ className }: { className?: string }) => (
    <svg className={`w-3.5 h-3.5 ${className || ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
    </svg>
);



// Schemes Data List
const schemesData = [
    {
        title: 'MAMATA - PMMVY',
        description: 'Providing maternity benefit support to eligible mothers for a healthy start.',
        badgeBg: 'bg-[#80134d]',
    },
    {
        title: 'Infrastructure',
        description: 'Strengthening Infrastructure facilities for women and child empowerment.',
        badgeBg: 'bg-[#5c2483]',
    },
    {
        title: 'UNNATI (Nutrition)',
        description: 'Improving nutrition support for children adolescents and pregnant women.',
        badgeBg: 'bg-[#9a3412]',
    },
    {
        title: 'E-Mandeya',
        description: 'Digital payment support for Service Providers and beneficiaries',
        badgeBg: 'bg-[#2d5e2e]',
    },
    {
        title: 'Inspection',
        description: 'Monitoring and inspection mechanism for quality service delivery.',
        badgeBg: 'bg-[#1c4596]',
    },
    {
        title: 'Malati Devi',
        description: 'Support for the girl child and women empowerment initiatives.',
        badgeBg: 'bg-[#80134d]',
    },
    {
        title: 'Scheme XYZ',
        description: 'Holistic support for women and children through innovative women.',
        badgeBg: 'bg-[#0e6ba8]',
    },
    {
        title: 'Other Services',
        description: 'Access additional services and support designed for women and children',
        badgeBg: 'bg-[#4a154b]',
    },
];

export default function Schemes() {
    return (
        <section className="relative w-full  lg:py-32 px-6 md:px-16 lg:px-28 xl:px-40 text-white select-none overflow-hidden font-sans">

            <div className="absolute inset-0 w-full h-full lg:block hidden">
                <img
                    className="w-full object-cover"
                    src={imageCollections.schemesbg}
                    alt="Schemes Background"
                />
            </div>


            <div className="relative z-10 max-w-[1440px] mx-auto">


                <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                            Scheme List
                        </h2>
                        <p className="text-gray-300 font-medium text-sm md:text-base mt-1.5">
                            Explore our initiative for the welfare and empowerment of women and children.
                        </p>
                    </div>


                    <a
                        href="#"
                        className="self-start md:self-auto bg-gradient-to-r from-[#8b185a] to-[#a21360] hover:from-[#a21360] hover:to-[#be126c] text-white px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-200 flex items-center space-x-2 shrink-0 border border-pink-500/30"
                    >
                        <span>View All Schemes</span>
                        <ArrowRightIcon />
                    </a>
                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
                    {schemesData.map((scheme) => (
                        <div
                            key={scheme.title}
                            className="bg-white text-gray-900 rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-white/20 group hover:-translate-y-1 cursor-pointer min-h-[190px]"
                        >
                            {/* Card Content Top */}
                            <div>
                                <div className="flex items-start space-x-3.5 mb-2.5">
                                    <div className={`w-10 h-10 rounded-full ${scheme.badgeBg} flex items-center justify-center shrink-0 shadow-xs`}>
                                        <BriefcaseIcon />
                                    </div>
                                    <h3 className="font-extrabold text-base text-gray-900 leading-snug group-hover:text-[#D61256] transition-colors pt-1">
                                        {scheme.title}
                                    </h3>
                                </div>
                                <p className="text-gray-600 text-xs leading-relaxed font-medium pl-0.5">
                                    {scheme.description}
                                </p>
                            </div>

                            {/* View More Pill Button */}
                            <div className="pt-4">
                                <span className="inline-flex items-center space-x-1.5 text-[#D61256] bg-pink-50/80 hover:bg-pink-100 border border-pink-100 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors">
                                    <span>View more</span>
                                    <ArrowRightIcon className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}