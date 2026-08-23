import React from 'react';
import bgEvent from '@/app/assets/background.webp';
import Image from 'next/image';
const eventList = [
    {
        id: 1,
        title: "Host giới thiệu & khai mạc sự kiện",
        span: "Hoàng Lê",
        time: "13:30 - 13:45",
        position: "right",
        description: "Đại diện FoundersUp chia sẻ về bối cảnh thị trường và lý do tổ chức event, giúp Founder tái định hình tư duy trước khi “vén màn” các bức tranh gọi vốn không được kể ở bất cứ nơi nào khác"
    },
    {
        id: 2,
        title: "Phác thảo nền móng",
        span: "Tuấn Anh",
        time: "13:45 - 14:15",
        description: "Với 10+ năm điều phối M&A, Mr. Tuấn Anh sẽ chỉ ra những điểm yếu cốt lõi khiến hồ sơ tài chính dễ bị bắt bài khi chất vấn dòng tiền. Phiên này tập trung vào cách cấu trúc số liệu nội bộ để tối ưu định giá và vạch rõ các cạm bẫy pháp lý trước khi ký kết"
    },
    {
        id: 3,
        title: "Bên trong phòng gọi vốn",
        span: "Đăng Phạm",
        time: "14:15 - 14:45",
        position: "right",
        description: "Kinh qua hàng loạt thương vụ đa dạng từ quy mô triệu đô đến các siêu thương vụ tỷ đô tại Wall Street, Mr. Đăng Phạm sẽ giải mã tư duy định giá của quỹ ngoại. Phiên chia sẻ giúp Founder nắm vững các trọng số định giá cốt lõi, nghệ thuật chuẩn bị hồ sơ và kỹ năng đàm phán để làm chủ màn gọi vốnPhân tích các chiến lược gọi vốn thành công trong ngành, từ đó đề xuất các giải pháp tối ưu cho các Founder đang trong quá trình raising capital."
    },
    {
        id: 4,
        title: "Tea Break: Giải lao & Networking",

        time: "14:45 - 15:15",
        position: "left"
    }
];

const EventSection = () => {
    return (
        <section className='relative w-full py-5 px-4 md:px-8 overflow-hidden min-h-screen'>
            <Image src={bgEvent} alt="Background" className=' absolute inset-0 object-cover z-0' fill />

            <div className="text-center relative z-10 max-w-6xl mx-auto flex flex-col items-center">
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold bg-[linear-gradient(to_bottom,#FFFFFF_8%,#76D0FF_25%,#FFFFFF_51%,#76D0FF_67%,#FFFFFF_86%)] text-transparent bg-clip-text drop-shadow-md mb-3 uppercase">
                    lịch trình
                    <span className="italic font-bold text-[#25E3F7]"> sự kiện</span>
                </h2>
                <p className="text-white font-bold text-sm sm:text-lg">05 Tháng 06, 2026 • 13:30 - 16:30</p>
            </div>



            <div className="relative">
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white -translate-x-1/2 hidden md:block"></div>


                <div className="flex flex-col gap-10 md:gap-12">
                    {eventList.map((event) => {

                        if (event.position === "right") {
                            return (
                                <div key={event.id} className="relative flex  items-start md:items-center w-full ">
                                    <div className="absolute left-6 md:left-1/2 md:-translate-1/2 w-3 h-3 rounded-full bg-white border-2 border-[#25E3F7] z-10 mt-1 md:mt-0"></div>
                                    <div key={event.time} className="flex items-center justify-end w-full md:w-1/2 md:mr-6 md:pr-6">
                                        <span className="text-[#25E3F7] font-mono text-lg font-semibold">{event.time}</span>
                                    </div>
                                    <div className="bg-card/5 border border-border/30 rounded-lg p-5 backdrop-blur-sm max-w-sm">
                                        <h3 className="text-white font-bold text-lg mb-1">{event.title}</h3>

                                        {event.span && (

                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 border border-white/20 mb-2 text-[#25E3F7] font-mono text-sm">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-user w-3.5 h-3.5 text-white"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                                {event.span}</span>)}

                                        {event.description && <p className="text-white text-sm mt-2">{event.description}</p>}
                                    </div>
                                </div>
                            );
                        } else {
                            return (
                                <div key={event.id} className="relative flex  items-start md:items-center w-full   ">
                                    <div className="absolute left-6 md:left-1/2 md:-translate-1/2 w-3 h-3 rounded-full bg-white border-2 border-[#25E3F7] z-10 mt-1 md:mt-0"></div>
                                    <div className="w-full md:w-1/2 item-center md:justify-end flex md:pr-6">

                                        <div className="bg-card/5 border border-border/30 rounded-lg p-5 backdrop-blur-sm max-w-sm">
                                            <h3 className="text-white font-bold text-lg mb-1">{event.title}</h3>

                                            {event.span && (

                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 border border-white/20 mb-2 text-[#25E3F7] font-mono text-sm">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-user w-3.5 h-3.5 text-white"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                                    {event.span}</span>)}


                                            {event.description && <p className="text-white text-sm mt-2">{event.description}</p>}
                                        </div>
                                    </div>
                                    <div key={event.time} className="flex items-center justify-start w-full md:w-1/2 md:pl-6">
                                        <span className="text-[#25E3F7] font-mono text-lg font-semibold">{event.time}</span>
                                    </div>
                                </div>
                            );
                        }
                    })}

                </div>
            </div>
        </section>

    );
}

export default EventSection;
