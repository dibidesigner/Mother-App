import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import heroimage from "../../assets/heroimage.jpg";

const slideImages = [heroimage, heroimage, heroimage];

export default function Herosection() {
    const swiperRef = useRef<SwiperType | null>(null);

    return (
        <section className="relative w-full bg-[#0B1B3D] text-white select-none overflow-hidden font-sans mt-23">

            <button
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous Slide"
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-xs flex items-center justify-center cursor-pointer group transition-all"
            >
                <ChevronLeft className="w-6 h-6 text-white/80 group-hover:text-white transition-colors" />
            </button>

            <button
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next Slide"
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-xs flex items-center justify-center cursor-pointer group transition-all"
            >
                <ChevronRight className="w-6 h-6 text-white/80 group-hover:text-white transition-colors" />
            </button>

            <Swiper
                onBeforeInit={(swiper) => {
                    swiperRef.current = swiper;
                }}
                modules={[Navigation, Pagination, Autoplay]}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                loop={true}
                className="w-full hero-swiper"
            >
                {slideImages.map((imgSrc, index) => (
                    <SwiperSlide key={index}>
                        <div className="w-full h-auto">
                            <img
                                src={imgSrc}
                                alt={`Hero Slide ${index + 1}`}
                                className="w-full h-full object-cover block"
                            />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <style>{`
                .hero-swiper .swiper-pagination {
                    bottom: 20px !important;
                }
                .hero-swiper .swiper-pagination-bullet {
                    width: 10px;
                    height: 10px;
                    background: rgba(255, 255, 255, 0.5);
                    opacity: 1;
                    transition: all 0.3s ease;
                }
                .hero-swiper .swiper-pagination-bullet-active {
                    background: #FFFFFF !important;
                    width: 26px;
                    border-radius: 6px;
                }
            `}</style>
        </section>
    );
}