import React from 'react';
import Image from 'next/image';
import thanhphu from '@/app/assets/thanhphu.webp'

const doList = [
    {
        id: 1,
        title: "Chuẩn bị hồ sơ tài chính",
        context: "Tư duy chiến lược trong việc tối ưu số liệu và dòng tiền trước khi gọi vốn, biến bức tranh tài chính thành điểm tựa vững chắc giúp Founder không bị ép giá.",
        bgImg: "/Khung-1.webp"
    },
    {
        id: 2,
        title: "Thiết kế hồ sơ gọi vốn",
        context: "Nghệ thuật đằng sau việc chọn lọc thông tin đưa vào gọi vốn, đánh trúng những chỉ số nhà đầu tư thực sự quan tâm, loại bỏ hoàn toàn các con số thừa làm loãng giá trị.",
        bgImg: "/Khung-2.webp"
    },
    {
        id: 3,
        title: "Định giá và đàm phán",
        context: "Luật ngầm của các quỹ đầu tư khi định giá doanh nghiệp & nghệ thuật đàm phán giúp Founder luôn giữ thế chủ động để bảo vệ giá trị gốc của mình khi gọi vốn.",
        bgImg: "/Khung-3.webp"
    },
    {
        id: 4,
        title: "Câu chuyện hậu đầu tư",
        context: "Góc khuất sau cái bắt tay triệu đô cùng áp lực vận hành dòng tiền về, trạng thái sự tỉnh táo giúp Founder quản trị rủi ro và giữ vững quyền điều hành.",
        bgImg: "/Khung-4.webp"
    }
]

const WaveSection = () => {
    return (
        <section className='relative w-full py-5 px-4 md:px-8 overflow-hidden min-h-screen'>

            <Image
                src={thanhphu}
                alt='bg'
                fill
                className="object-cover object-top z-0"
                sizes="100vw"
                priority
            />

            <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center">
                <h2 className="text-center font-display text-2xl sm:text-3xl md:text-4xl md:pt-5 md:pb-0 font-bold uppercase mb-6 leading-[1.3] md:leading-[3rem] pb-2 max-w-6xl bg-[linear-gradient(to_bottom,#FFFFFF_8%,#76D0FF_25%,#FFFFFF_51%,#76D0FF_67%,#FFFFFF_86%)] text-transparent bg-clip-text drop-shadow-md">
                    vén màn những câu chuyện chưa kể đằng sau <br />
                    ánh hào quang của các thương vụ gọi vốn triệu đô
                </h2>
            </div>


            <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-8" >
                {doList.map((item) => (
                    <div
                        key={item.id}
                        style={{
                            backgroundImage: `url(${item.bgImg})`,
                        }}

                        className="w-full min-h-[160px] bg-[length:100%_100%] bg-no-repeat
                         bg-center flex flex-col justify-center py-4 pr-6 pl-[100px] md:pl-[120px]"
                    >
                        <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
                        <p className="text-blue-100/90 text-sm leading-relaxed">{item.context}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default WaveSection;