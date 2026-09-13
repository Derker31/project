'use client'
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import bgPayment from '@/app/assets/background.webp'

const Payment = () => {
    const bank = process.env.NEXT_PUBLIC_SEPAY_BANK || 'MBBank';
    const account = process.env.NEXT_PUBLIC_SEPAY_ACCOUNT || '987231052005';
    const holder = encodeURIComponent(process.env.NEXT_PUBLIC_SEPAY_HOLDER || 'PHAM TRUNG DUC');

    const getAmountData = () => {
        if (typeof window === 'undefined') {
            return { raw: 499000, display: '499.000' };
        }

        const params = new URLSearchParams(window.location.search);
        const amountParam = params.get('amount');

        if (amountParam) {
            const cleanNumber = Number(String(amountParam).replace(/[\.,]/g, ''));
            if (!Number.isNaN(cleanNumber)) {
                return { raw: cleanNumber, display: cleanNumber.toLocaleString('vi-VN') };
            }
        }

        const savedAmount = sessionStorage.getItem('checkoutAmount');
        if (savedAmount) {
            const cleanSaved = Number(savedAmount.replace(/[\.,]/g, ''));
            if (!Number.isNaN(cleanSaved)) {
                return { raw: cleanSaved, display: cleanSaved.toLocaleString('vi-VN') };
            }
        }

        return { raw: 499000, display: '499.000' };
    };

    const [{ raw: amountRaw, display: amountDisplay }] = useState(getAmountData);
    const [orderCode] = useState(() => {
        if (typeof window === 'undefined') return 'SEPAY-DEFAULT';

        return new URLSearchParams(window.location.search).get('orderCode') || `SEPAY-${Date.now()}`;
    });
    const [paymentStatus, setPaymentStatus] = useState<'pending' | 'paid'>('pending');

    useEffect(() => {
        if (!orderCode || paymentStatus === 'paid') return;

        let isMounted = true;

        const checkPaymentStatus = async () => {
            try {
                const response = await fetch(`/api/sepay?orderCode=${encodeURIComponent(orderCode)}`, {
                    cache: 'no-store',
                });
                const data = await response.json();

                if (!isMounted) return;

                if (data?.status === 'paid') {
                    setPaymentStatus('paid');
                    window.location.href = '/success';
                }
            } catch (error) {
                console.error('Lỗi khi kiểm tra trạng thái thanh toán:', error);
            }
        };

        checkPaymentStatus();
        const interval = window.setInterval(checkPaymentStatus, 4000);

        return () => {
            isMounted = false;
            window.clearInterval(interval);
        };
    }, [orderCode, paymentStatus]);

    const qrAmount = String(amountRaw);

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
                    <p className="text-muted-foreground mb-6">Mã đơn hàng: <span className="text-white font-bold text-lg">{orderCode}</span></p>
                    <div className="bg-white p-4 rounded-xl inline-block mb-6 relative w-48 h-48 mx-auto">
                        <img
                            src={`https://vietqr.app/img?bank=${bank}&acc=${account}&template=&amount=${qrAmount}&showinfo=false&holder=${holder}`}
                            alt="QR Code"
                            className="w-full h-full object-contain"
                        />
                    </div>
                    <div className="space-y-4 text-left bg-black/20 p-4 rounded-lg">
                        <p className="text-white">Số tiền cần thanh toán:</p>
                        <p className="text-green-400 font-bold text-xl">{amountDisplay} VND</p>
                    </div>
                    <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-300">
                        {paymentStatus === 'paid' ? (
                            <>
                                <div className="w-4 h-4 rounded-full bg-green-500"></div>
                                <span>Thanh toán thành công. Đang chuyển hướng...</span>
                            </>
                        ) : (
                            <>
                                <div className="w-4 h-4 rounded-full border-2 border-[#00F0FF] border-t-transparent animate-spin"></div>
                                <span>Đang chờ xác nhận thanh toán...</span>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Payment;
