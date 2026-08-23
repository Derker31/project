import React from 'react';
import Image from 'next/image';
import thanhPhu from '@/app/assets/thanhphu.webp'

const NetworkingSection = () => {
    return (
        <section className="relative w-full py-5 px-4 md:px-8 overflow-hidden" >
            <Image src={thanhPhu} alt="Background"
                fill
                sizes='100vm'
                priority
                className='object-cover' />
            <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center">
                <h2 className="text-center font-display text-3xl sm:text-4xl md:text-5xl md:pt-10 font-bold uppercase mb-8 md:mb-10 leading-[1.3] md:leading-[4rem] pb-2 bg-[linear-gradient(to_bottom,#FFFFFF_8%,#76D0FF_25%,#FFFFFF_51%,#76D0FF_67%,#FFFFFF_86%)] text-transparent bg-clip-text drop-shadow-md">
                    CƠ HỘI THU NẠP KIẾN THỨC
                    <br />
                    CHƯA TỪNG ĐƯỢC CÔNG KHAI
                </h2>
                <div className="relative w-full max-w-6xl mx-auto flex items-center justify-center p-2">
                    <Image src="/Container.webp" alt="Container"
                        fill
                        sizes='100vm'
                        priority
                        className='object-cover'
                    />
                    <div className="relative z-10 text-center">
                        <p className="text-white text-base sm:text-lg md:text-xl lg:text-xl italic font-medium leading-relaxed sm:leading-loose max-w-3xl px-2">
                            Tại đây bạn không chỉ hiểu rõ hơn về hành trình gọi vốn, mà còn biết chính xác mình cần làm gì khác đi, ngay từ ngày mai.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default NetworkingSection;
