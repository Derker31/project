"use client"
import React from 'react';
import Image from 'next/image';
import thanhPhu from '@/app/assets/thanhphu.webp'
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
const SliderSection = () => {
    const sponsors = [
        { id: 1, src: "/CDI.webp", alt: "CDI" },
        { id: 2, src: "/Ascensia.webp", alt: "Ascensia" },
        { id: 3, src: "/Fortune.webp", alt: "Fortune" },
        { id: 4, src: "/Getvini.webp", alt: "Getvini" },
        { id: 5, src: "/ninaGroup.webp", alt: "ninaGroup" },
        { id: 6, src: "/Group344.webp", alt: "Group344" }
    ];
    return (
        <section className="relative w-full py-5 px-4 md:px-8 overflow-hidden " >
            <Image src={thanhPhu} alt="Thanh Phu" fill sizes="100vw" className="object-cover" />
            <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center">
                <div className="flex flex-col items-center w-full mb-5 sm:mb-8">
                    <div className="relative w-full max-w-[90%] sm:max-w-2xl md:max-w-3xl aspect-[1073/201] mb-6 sm:mb-10">
                        <Image src="/fade.webp" alt="Fade" fill sizes="100vw" className="object-contain" />
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl md:text-5xl md:pt-10 font-bold uppercase tracking-wider text-center leading-snug pb-2 bg-[linear-gradient(to_bottom,#FFFFFF_8%,#76D0FF_25%,#FFFFFF_51%,#76D0FF_67%,#FFFFFF_86%)] text-transparent bg-clip-text drop-shadow-md">
                        CÁC NHÀ TÀI TRỢ CHO SỰ KIỆN</h2>
                </div>
                <div className="w-full max-w-5xl overflow-hidden mt-4">
                    <Swiper
                        modules={[Autoplay, Navigation, Pagination]}
                        spaceBetween={15}
                        slidesPerView={4}
                        autoplay={{ delay: 2500, disableOnInteraction: false }}
                        loop={true}
                        className="rounded-2xl overflow-hidden shadow-md"
                    >
                        {sponsors.map((sponsor) => (
                            <SwiperSlide key={sponsor.id} className="flex items-center justify-center">
                                <div className="relative w-full h-24 sm:h-32 md:h-40 lg:h-48">
                                    <Image src={sponsor.src} alt={sponsor.alt} fill sizes="100vw" className="object-contain" />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
}

export default SliderSection;
