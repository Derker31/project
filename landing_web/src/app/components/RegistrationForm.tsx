'use client'
import React, { useState } from 'react';
import Image from 'next/image';
import thanhPhu from '@/app/assets/thanhphu.webp'
import { useRouter } from 'next/navigation';

const RegistrationForm = () => {
    const router = useRouter()
    const [subtotal] = useState(499000)
    const [couponCode, setCouponCode] = useState('')
    const [discountPercent, setDiscountPercent] = useState(0)
    const [isLoading, setIsLoading] = useState(false)

    const validCoupons: Record<string, number> = {
        'FREE': 100,
        'SALE50': 50,
        'SALE100': 100,
        'SALE99': 99,
        '100%': 100,
    };

    const normalizeCouponCode = (value: string) => value.trim().toUpperCase().replace(/\s+/g, '');

    const handleInputChange = (value: string) => {
        setCouponCode(value);
        const cleanCode = normalizeCouponCode(value);
        const percent = validCoupons[cleanCode] ?? validCoupons[cleanCode.replace(/[^A-Z0-9]/g, '')] ?? 0;
        setDiscountPercent(percent);
    };

    const discountAmount = (subtotal * discountPercent) / 100;
    const total = subtotal - discountAmount;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);

        const formData = new FormData(e.currentTarget);
        const formValues = Object.fromEntries(formData.entries());

        try {
            const normalizedCode = normalizeCouponCode(couponCode);
            const currentDiscount = validCoupons[normalizedCode] ?? validCoupons[normalizedCode.replace(/[^A-Z0-9]/g, '')] ?? 0;
            const finalTotal = Math.max(0, subtotal - (subtotal * currentDiscount) / 100);
            const finalAmountValue = Math.round(finalTotal);
            const orderCode = `SEPAY-${Date.now()}`;

            const response = await fetch('/api/sheet', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...formValues,
                    promoCode: couponCode,
                    discountPercent: currentDiscount,
                    finalTotal,
                    orderCode,
                }),
            });

            if (response.ok) {
                if (finalAmountValue <= 0) {
                    sessionStorage.setItem('checkoutAmount', '0');
                    router.push('/success');
                } else {
                    sessionStorage.setItem('checkoutAmount', String(finalAmountValue));
                    router.push(`/payment?amount=${finalAmountValue}&orderCode=${encodeURIComponent(orderCode)}`);
                }
            } else {
                alert('Có lỗi xảy ra khi lưu thông tin. Vui lòng thử lại!');
            }
        } catch (error) {
            console.error('Lỗi khi submit:', error);
            alert('Lỗi kết nối đến máy chủ!');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="relative py-20 px-4">
            <Image src={thanhPhu}
                alt="Background"
                fill
                sizes='100vw'
                priority
                className='object-cover' />
            <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="">
                    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl mb-6">Đăng ký <span className="text-[#25E3F7] font-bold">tham gia</span></h2>
                    <p className="text-white leading-relaxed mb-8 max-w-lg">Đây là sự kiện giới hạn số lượng tham dự để đảm bảo chất lượng của buổi sự kiện. Vui lòng đăng ký sớm để có một buổi chia sẻ.</p>
                    <div className="space-y-6 mb-10">
                        <div className="flex items-start gap-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-coffee w-5 h-5 text-[#25E3F7]"><path d="M10 2v2"></path><path d="M14 2v2"></path><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"></path><path d="M6 2v2"></path></svg>
                            <div className="">
                                <h4 className="font-display text-foreground text-lg">Hình thức</h4>
                                <p className="text-muted-foreground text-sm">Diễn đàn thảo luận</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-5 h-5 text-[#25E3F7]"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                            <div className="">
                                <h4 className="font-display text-foreground text-lg">Chi phí tham dự </h4>
                                <div className="flex items-center gap-2">
                                    <p className="text-[#25E3F7] font-semibold text-xl">
                                        {total.toLocaleString('vi-VN')}&nbsp;₫
                                    </p>
                                    {discountPercent > 0 && (
                                        <p className="text-gray-400 line-through text-sm">
                                            {subtotal.toLocaleString('vi-VN')}&nbsp;₫
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="">
                        <Image src="/logo-founderup.webp"
                            alt="Logo"
                            width={100}
                            height={50} />
                        <p className="text-white text-sm mb-3 font-bold">The Nexus For The Brave</p>
                        <div className="flex gap-3">
                            <a href="https://www.facebook.com/groups/doilamchu" target="_blank" className="text-muted-foreground hover:text-accent transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook w-5 h-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
                        </div>
                    </div>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="text-sm text-foreground mb-1.5 block">Họ và tên <span className="text-accent">*</span></label>
                        <input placeholder="Họ tên" className="flex h-10 w-full rounded-md border border-input  bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-secondary/60 border-border" name="name"></input>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm text-foreground mb-1.5 block">Chức vụ <span className="text-accent">*</span></label>
                            <input placeholder="CEO / Founder" className="flex h-10 w-full rounded-md border border-input  bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-secondary/60 border-border" name="position"></input>
                        </div>
                        <div>
                            <label className="text-sm text-foreground mb-1.5 block">Công ty (Nhập đầy đủ tên để verify) <span className="text-accent">*</span></label>
                            <input placeholder="Tên công ty" className="flex h-10 w-full rounded-md border border-input  bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-secondary/60 border-border" name="company"></input>
                        </div>
                    </div>
                    <div>
                        <label className="text-sm text-foreground mb-1.5 block">Số điện thoại <span className="text-accent">*</span></label>
                        <input placeholder="Số điện thoại" className="flex h-10 w-full rounded-md border border-input  bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-secondary/60 border-border" name="phone"></input>
                    </div>
                    <div>
                        <label className="text-sm text-foreground mb-1.5 block">Email <span className="text-accent">*</span></label>
                        <input placeholder="Email" className="flex h-10 w-full rounded-md border border-input  bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-secondary/60 border-border" name="email"></input>
                    </div>
                    <div>
                        <label className="text-sm text-foreground mb-1.5 block">Câu hỏi bạn muốn thảo luận trong buổi meet-up? <span className="text-accent">*</span></label>
                        <textarea placeholder="Câu hỏi" className="flex h-10 w-full rounded-md border border-input  bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-secondary/60 border-border" name="question"></textarea>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm text-foreground mb-1.5 block">Hình ảnh đính kèm (nếu có) <span className="text-accent">*</span></label>

                            <input type="file" className="flex h-10 w-full rounded-md border border-input  bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-secondary/60 border-border" name="attachment"></input>
                        </div>
                        <div>
                            <label className="text-sm text-foreground mb-1.5 block">Công ty (Nhập đầy đủ tên để verify) <span className="text-accent">*</span></label>

                            <select name="companySelect" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background md:text-sm bg-secondary/60 border-border">
                                <option value="">Chọn công ty</option>
                                <option value="Company A">Company A</option>
                                <option value="Company B">Company B</option>
                                <option value="Company C">Company C</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="text-sm text-foreground mb-1.5 block">Mã khuyến mãi (nếu có) <span className="text-accent">*</span></label>
                        <input placeholder="Mã khuyến mãi"
                            className="flex h-10 w-full rounded-md border border-input  bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-secondary/60 border-border"
                            name="promoCode"
                            onChange={(e) => handleInputChange(e.target.value)}
                            value={couponCode}
                        >
                        </input>
                        {discountPercent > 0 ? (
                            <p className="text-[#25E3F7] text-xs mt-1.5 font-medium">
                                ✓ Áp dụng thành công: Giảm {discountPercent}%
                            </p>
                        ) : (
                            couponCode.trim() && (
                                <p className="text-gray-400 text-xs mt-1.5">
                                    Mã không hợp lệ hoặc đang nhập...
                                </p>
                            )
                        )}
                    </div>


                    <button type="submit" disabled={isLoading} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 px-4 py-2 w-full h-12 text-base font-display bg-[#00F0FF] hover:bg-[#00F0FF]/90 text-black font-semibold">
                        {isLoading ? 'Đang xử lý...' : 'Tiếp tục thanh toán'}
                    </button>

                    <p className="text-xs text-muted-foreground text-center">
                        Bằng việc đăng ký, bạn đồng ý với việc BTC sử dụng thông tin để liên hệ xác nhận.
                    </p>
                </form>
            </div>
        </section >
    );
}

export default RegistrationForm;