import React from 'react';
import bgBusiness from '@/Image.webp';
import Image from 'next/image';
const BusinessSection = () => {
    return (
        <section className="relative w-full py-5 px-4 md:px-8 overflow-hidden min-h-screen">
            <Image src={bgBusiness} alt="Background" className="absolute inset-0 object-cover z-0" fill />
            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-8 md:gap-12 py-12">
                <h1>FOUNDERSUP 2026</h1>
                <h2 className="text-center font-display text-3xl sm:text-4xl md:text-5xl md:pt-10 font-bold uppercase mb-6 md:mb-6 leading-snug pb-2 bg-[linear-gradient(to_bottom,#FFFFFF_8%,#76D0FF_25%,#FFFFFF_51%,#76D0FF_67%,#FFFFFF_86%)] text-transparent bg-clip-text drop-shadow-md">
                    BUSINESS FINANCE WORKSHOP
                </h2>
            </div>
        </section>
    );
}

export default BusinessSection;
