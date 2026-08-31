import { imageCollections } from "../../assets/ImageCollection";

// Custom SVG Icons
const InfoIcon = () => (
    <svg className="w-4 h-4 text-brand-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
);

const MessageIcon = () => (
    <svg className="w-4 h-4 text-brand-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
);

export default function Members() {
    return (
        <section className="relative w-full select-none py-20">

            <div className="absolute inset-0 w-full">
                <img className="w-full h-full object-cover " src={imageCollections.membersbg} alt="membersbg" />
            </div>
            <div className="w-full px-4 md:px-16 lg:px-28 xl:px-40 lg:py-20">

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">


                    {/* ================= LEFT SECTION ================= */}
                    <div className="flex flex-col justify-start pr-0 lg:pr-6 border-b lg:border-b-0 pb-8 lg:pb-0 border-pink-100">
                        <div className="flex lg:flex-row flex-col lg:items-end items-center justify-center lg:justify-start lg:gap-32 mb-8 gap-10">

                            <div className="flex flex-col items-center text-center">
                                <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full border-[5px] border-white shadow-lg overflow-hidden bg-pink-100 transition-transform duration-300 hover:scale-105">
                                    <img
                                        src={imageCollections.cmimage}
                                        alt="Shri Mohan Charan Majhi"
                                        className="w-full h-full object-cover object-top"
                                        onError={(e) => {
                                            (e.target as HTMLElement).style.display = 'none';
                                        }}
                                    />

                                </div>
                                <h3 className="text-text-navy font-extrabold text-sm sm:text-base mt-3 leading-snug">
                                    Shri Mohan Charan Majhi
                                </h3>
                                <p className="text-gray-600 text-xs font-semibold mt-0.5">
                                    Hon'ble Chief Minister
                                </p>
                                <p className="text-gray-500 text-[11px] font-medium">
                                    Government of Odisha
                                </p>
                            </div>

                            <div className="flex flex-col items-center text-center">
                                <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full border-[5px] border-white shadow-lg overflow-hidden bg-pink-100 transition-transform duration-300 hover:scale-105">
                                    <img
                                        src={imageCollections.dcmimage}
                                        alt="Smt. Pravati Parida"
                                        className="w-full h-full object-cover object-top"
                                        onError={(e) => {
                                            (e.target as HTMLElement).style.display = 'none';
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 to-brand-magenta/40 flex items-center justify-center text-white font-bold text-xl -z-10">
                                        PP
                                    </div>
                                </div>
                                <h3 className="text-text-navy font-extrabold text-sm sm:text-base mt-3 leading-snug">
                                    Smt. Pravati Parida
                                </h3>
                                <p className="text-gray-600 text-xs font-semibold mt-0.5">
                                    Deputy Chief Minister, Odisha
                                </p>
                                <p className="text-gray-500 text-[11px] font-medium">
                                    Government of India
                                </p>
                            </div>

                        </div>

                        <div className="mt-4">
                            <div className="flex items-center space-x-2.5 mb-2.5">
                                <div className="w-10 h-10 rounded-full bg-white border border-pink-200 shadow-xs flex items-center justify-center shrink-0">
                                    <InfoIcon />
                                </div>
                                <h2 className="text-text-navy font-extrabold text-lg sm:text-xl flex flex-col">
                                    <span>About Mother App</span>
                                    <span className="w-18 h-0.75 bg-brand-primary rounded-full"></span>
                                </h2>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed font-bold">
                                Unified Mother App enable citizen to access maternity benefit support, scheme, services and updates of the women & child Development Department, Government of Odisha in one place. Unified Mother App enable citizen to access maternity benefit support, scheme, services and updates of the women.
                            </p>
                        </div>
                    </div>

                    <div className="hidden lg:block absolute top-12 bottom-12 left-1/2 w-[1px] bg-gradient-to-b from-pink-200/20 via-pink-300/40 to-pink-200/20 -translate-x-1/2"></div>

                    {/* ================= RIGHT SECTION ================= */}
                    <div className="flex flex-col justify-center pl-0 lg:pl-6">
                        <div className="flex items-center space-x-5 mb-8">
                            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full border-[5px] border-white shadow-lg overflow-hidden bg-pink-100 shrink-0 transition-transform duration-300 hover:scale-105">
                                <img
                                    src={imageCollections.seceratary}
                                    alt="Dr. Mrinalini Darswal, IAS"
                                    className="w-full h-full object-cover object-top"
                                    onError={(e) => {
                                        (e.target as HTMLElement).style.display = 'none';
                                    }}
                                />

                            </div>
                            <div className="flex flex-col">
                                <h3 className="text-text-navy font-extrabold text-base sm:text-lg leading-snug">
                                    Dr. Mrinalini Darswal, IAS
                                </h3>
                                <p className="text-gray-600 text-xs font-semibold mt-0.5">
                                    Commissioner-cum-Secretary
                                </p>
                                <p className="text-gray-500 text-[11px] font-medium">
                                    Women and Child Development
                                </p>
                            </div>
                        </div>

                        {/* Message from Secretary's Desk */}
                        <div>
                            <div className="flex items-center space-x-2.5 mb-2.5">
                                <div className="w-10 h-10 rounded-full bg-white border border-pink-200 shadow-xs flex items-center justify-center shrink-0">
                                    <MessageIcon />
                                </div>
                                <h2 className="text-text-navy font-extrabold text-lg flex flex-col items-start">
                                    <span>Message from Secretary's Desk</span>
                                    <span className="w-18 h-0.75 bg-brand-primary rounded-full"></span>
                                </h2>
                            </div>
                            <blockquote className="text-black text-md leading-relaxed font-bold">
                                “Our commitment to ensure holistic development and well-being of women and children across Odisha. The Unified Mother App simplifies access to services, improves transparency and ensures timely delivery of benefits”
                            </blockquote>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}