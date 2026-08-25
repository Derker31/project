'use client'
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import bgPayment from '@/app/assets/background.webp'
const Payment = () => {
    const [amount, setAmount] = useState('499.000');

    useEffect(() => {

        const params = new URLSearchParams(window.location.search);
        const amountParam = params.get('amount');
        if (amountParam) {

            const cleanNumber = Number(amountParam.replace(/[\.,]/g, ''));


            if (!isNaN(cleanNumber)) {
                setAmount(cleanNumber.toLocaleString('vi-VN'));
            } else {
                setAmount((499000).toLocaleString('vi-VN'));
            }
        } else {
            setAmount((499000).toLocaleString('vi-VN'));
        }
    }, []);

    return (
        <div className="relative w-full h-full overflow-hidden min-h-screen" >
            <Image
                src={bgPayment}
                alt="Background"
                fill
                sizes='100vw'
                priority
                className='object-cover '>
            </Image>
            <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center justify-center min-h-screen">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl max-w-md w-full shadow-2xl text-center">
                    <h2 className="text-3xl font-display text-white mb-2">THANH TOÁN</h2>
                    <p className="text-muted-foreground mb-6">Mã đơn hàng:<span className="text-white font-bold text-lg">123456789</span></p>

                    <div className="bg-white p-4 rounded-xl inline-block mb-6 relative w-48 h-48 mx-auto">
                        <img src="/qr-code.png" alt="QR Code" className="w-full h-full object-cover" />

                    </div>
                    <div className="space-y-4 text-left bg-black/20 p-4 rounded-lg">
                        <p className="text-white">Số tiền cần thanh toán:</p>
                        <p className="text-green-400 font-bold text-xl">{amount} VND</p>
                    </div>
                    <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-300">
                        <div className="w-4 h-4 rounded-full border-2 border-[#00F0FF] border-t-transparent animate-spin"></div>
                        <span>Đang chờ xác nhận thanh toán...</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Payment;
