import React from 'react';
import Image from 'next/image';
import btn from '@/app/assets/button.webp';
const WorkShopSection = () => {
    const topics = [
        {
            id: "01",
            title: "BỘ KHUNG TÀI CHÍNH CHO DOANH NGHIỆP",
            desc: "Biết chính xác những con số nào investor thật sự nhìn vào để xây dựng nền móng tài chính vững chắc, trình bày câu chuyện doanh nghiệp có sức thuyết phục và không bị động khi bước vào bàn đàm phán."
        },
        {
            id: "02",
            title: "BÊN TRONG PHÒNG GỌI VỐN: CHUẨN BỊ - ĐÀM PHÁN - ĐỊNH GIÁ",
            desc: "Chấm dứt tình trạng chuẩn bị nhiều nhưng vẫn bị từ chối. Founder cần biết chính xác hồ sơ cần có gì, đàm phán như thế nào khi chưa ở thế thượng phong và cách tự evaluate business của mình trước khi investor làm điều đó với bạn."
        },
        {
            id: "03",
            title: "QUẢN TRỊ NHÂN TÂM: BIẾN HOANG MANG THÀNH SỨC BẬT",
            desc: "Cung cấp bộ giải pháp chiến lược giúp founder hàn gắn đứt gãy nội bộ, chuyển hóa tâm thế nhân sự từ việc bị động chịu trận sang chủ động thích ứng và đồng kiến tạo giá trị cùng doanh nghiệp."
        },
        {
            id: "04",
            title: "GIẢI PHẪU TÀI CHÍNH DOANH NGHIỆP: TỐI ƯU DÒNG TIỀN, TẠO LỰC REBOUND",
            desc: "Những bài học máu xương về quản trị huyết mạch doanh nghiệp. Phương pháp rà soát hệ thống để mạnh tay triệt tiêu chi phí chết và định vị đúng khoản đầu tư điểm rơi, chấm dứt tình trạng cắt giảm ngân sách cơ học và đầu tư theo cảm tính."
        }
    ];

    return (
        <section className="relative w-full py-5 px-4 md:px-8 overflow-hidden min-h-screen">
            <div className="bg-transparent">
                <Image src="/bgWorkshop.webp" alt="Background"
                    fill
                    sizes='100vm'
                    priority
                    className='object-cover' />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center">
                <div className="w-full flex flex-col items-center mb-12 sm:mb-16 text-center drop-shadow-2xl">
                    <h1 className="font-display text-4xl sm:text-7xl md:text-[5rem] lg:text-[6rem] font-black uppercase tracking-tight leading-snug pb-2 bg-[linear-gradient(to_bottom,#FFFFFF_8%,#76D0FF_25%,#FFFFFF_51%,#76D0FF_67%,#FFFFFF_86%)] text-transparent bg-clip-text drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        FOUNDERSUP <span className="font-medium">2026</span>
                    </h1>
                    <h2 className="font-display text-[1.2rem] sm:text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-wider leading-snug pb-2 bg-[linear-gradient(to_bottom,#FFFFFF_8%,#76D0FF_25%,#FFFFFF_51%,#76D0FF_67%,#FFFFFF_86%)] text-transparent bg-clip-text drop-shadow-md">
                        BUSINESS FINANCE WORKSHOP
                    </h2>
                </div>

                <div className="w-full flex flex-col lg:flex-row items-stretch gap-8 lg:gap-12 mb-16">
                    <div className="w-full lg:w-1/2 flex items-center justify-center">
                        <div className="relative rounded-2xl p-1 bg-gradient-to-tr from-blue-600 via-transparent to-cyan-400">
                            <div className="bg-[#0a0a0a] rounded-xl overflow-hidden aspect-video relative">
                                <video src="https://res.cloudinary.com/dhvuleqqe/video/upload/v1780202678/_1mb_nmgg8d.mp4" className="w-full h-full object-cover rounded-tl-[36px] rounded-br-[36px]" autoPlay loop playsInline controls muted />
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="w-full lg:w-1/2 flex flex-col justify-center">
                        <h3 className="text-white font-display font-bold text-lg sm:text-xl lg:text-2xl uppercase leading-snug mb-8">
                            Không chỉ nghe lý thuyết, bạn sẽ được thực hành – cá nhân hóa – áp dụng ngay cho doanh nghiệp của mình ngay trong sự kiện!
                        </h3>

                        <div className="space-y-6">
                            {topics.map((topic) => (
                                <div key={topic.id} className="flex flex-col">
                                    <h4 className="text-white font-bold text-sm sm:text-base leading-tight mb-2 uppercase">
                                        {topic.id}. {topic.title}
                                    </h4>
                                    <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
                                        {topic.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="relative z-10 w-[240px] ">
                    <a
                        href="#"
                        className="block animate-vibrate hover:scale-105 transition-transform duration-300 drop-shadow-2xl"
                    >
                        <Image
                            src={btn}
                            alt='NutDangKy'
                            className="w-full h-full object-contain"

                        />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default WorkShopSection;