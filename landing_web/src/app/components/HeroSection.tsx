import React from 'react';
import buttonRegister from '@/app/assets/button.webp'
import thanhPhu from '@/app/assets/thanhphu.webp'
import bgSection from '@/app/assets/banner-worshop.webp'
import Image from 'next/image';

const HeroSection = () => {
    return (
        <div className='w-full flex flex-col items-center mt-[4rem] md:mt-0'>
            <section className="relative w-full aspect-video md:aspect-auto md:h-screen overflow-hidden w-full">
                <Image
                    src={bgSection}
                    alt="Banner"
                    fill
                    sizes='100vm'
                    priority
                    className='object-cover'
                />
            </section>
            <div className='relative w-full flex items-center justify-center py-12'>
                <div className="absolute inset-0 z-0">
                    <Image
                        src={thanhPhu}
                        alt='ThanhPhu'
                        fill
                        className='object-cover object-center'
                    />

                </div>
                <div className="relative z-10 w-[240px] ">
                    <a
                        href="#"
                        className="block animate-vibrate hover:scale-105 transition-transform duration-300 drop-shadow-2xl"
                    >
                        <Image
                            src={buttonRegister}
                            alt='NutDangKy'
                            className="w-full h-full object-contain"

                        />
                    </a>
                </div>
            </div>
        </div>
    );
}

export default HeroSection;
