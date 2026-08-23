'use client'
import React from 'react';
import bgSuccess from '@/app/assets/background.webp'
import Image from 'next/image';
import Link from 'next/link';
const Success = () => {
    return (
        <div className="relative w-full h-full overflow-hidden min-h-screen" >
            <Image
                src={bgSuccess}
                alt="Background"
                fill
                sizes='100vw'
                priority
                className='object-cover '>
            </Image>
            <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center justify-center min-h-screen">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl max-w-md w-full shadow-2xl text-center">
                    <h2 className="text-3xl font-display text-white mb-2">CẢM ƠN</h2>
                    <p className="text-muted-foreground mb-6"><span className="text-white font-bold text-lg">FOUNDER </span></p>


                    <div className="space-y-4 text-left bg-black/20 p-4 rounded-lg">
                        <p className="text-white">Thông tin đơn hàng</p>

                    </div>
                    <Link href="/" >
                        <button type="submit" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 px-4 py-2 w-full h-12 text-base font-display bg-[#00F0FF] hover:bg-[#00F0FF]/90 text-black font-semibold">
                            Quay lại trang chủ
                        </button>
                    </Link>
                </div>
            </div>
        </div >
    );
}

export default Success;
