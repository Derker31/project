import React from 'react';
import bgSeason from '@/app/assets/thanhphu.webp';
import Image from 'next/image';
import btn from '@/app/assets/button.webp';
const seasonList = [
    {
        id: 1,
        title: "Sự thật phía sau bàn đàm phán",
        desc: "Cơ hội hiếm hoi lắng nghe những người trong cuộc – những người từng ngồi ở cả hai phía nói thẳng, nói thật về thực tế diễn ra sau cánh cửa đóng kín, các điều khoản bẫy cần cảnh giác, và lý do vì sao nhiều doanh nghiệp bị từ chối dù hồ sơ rất đẹp.",
        bg: "/1.webp",
        pos: 'left'
    },
    {
        id: 2,
        title: "Chủ động định giá doanh nghiệp",
        desc: "Làm chủ bộ khung tiêu chí đánh giá cốt lõi mà các quỹ đầu tư thực sự áp dụng. Tự nhận diện và xử lý các điểm yếu tài chính trước khi đối tác chỉ ra, từ đó chuẩn bị sẵn sàng phương án phản biện cho những câu hỏi hóc búa nhất ngay tại bàn hội đồng.",
        bg: "/2.webp",
        pos: 'right'
    },
    {
        id: 3,
        title: "Đặc quyền gia nhập The Private Club",
        desc: "Nhận tấm vé bước vào câu lạc bộ kín sau sự kiện cùng Host, các Diễn giả và cộng đồng Founder triệu đô. Đi kèm đặc quyền nhận cố vấn chiến lược trực tiếp từ hội đồng chuyên gia để tháo gỡ chính xác các lỗ hổng vận hành và bài toán tài chính cho doanh nghiệp của mình.",
        bg: "/3.webp",
        pos: 'left'
    }
];
const SeasonSection = () => {
    return (
        <section className="relative w-full py-5 px-4 md:px-8 overflow-hidden min-h-screen">
            <Image src={bgSeason} alt="Background" className="absolute inset-0 object-cover z-0" fill />
            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-8 md:gap-12 py-12">
                <h2 className="text-center font-display text-3xl sm:text-4xl md:text-5xl md:pt-10 font-bold uppercase mb-6 md:mb-6 leading-snug pb-2 bg-[linear-gradient(to_bottom,#FFFFFF_8%,#76D0FF_25%,#FFFFFF_51%,#76D0FF_67%,#FFFFFF_86%)] text-transparent bg-clip-text drop-shadow-md">
                    LÝ DO BẠN PHẢI CÓ MẶT
                </h2>

                <div className="flex flex-col gap-12 sm:gap-16 w-full">
                    {seasonList.map((season, index) => (

                        <div className="flex flex-col w-full px-2 sm:px-10">

                            <div className="relative w-full aspect-[844/116] flex items-center justify-center -mb-2"
                                style={{
                                    backgroundImage: `url(${season.bg})`,
                                    backgroundSize: 'cover',
                                }}

                            >
                                <div className={`absolute inset-0 flex flex-col justify-center ${index % 2 !== 0 ? 'items-end text-right pr-[18%] pl-[4%]' : 'items-start text-left pl-[18%] pr-[4%]'}`}
                                >
                                    <h3 className="font-display font-bold text-[15px] sm:text-md md:text-lg lg:text-xl text-white uppercase leading-tight drop-shadow-md">{season.title}</h3>

                                </div>
                            </div>
                            <p className={`w-full pt-4 md:pt-6 ${index % 2 !== 0 ? 'items-end text-right pr-[18%] pl-[4%]' : 'items-start text-left pl-[18%] pr-[4%]'}`}
                            >{season.desc}
                            </p>
                        </div>
                    ))}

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

        </section >
    );
}

export default SeasonSection;
