export default function Navbar() {
    return (
        <nav className="bg-blue-600 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <div className="text-xl font-bold">Logo Của Bạn</div>
                <div className="space-x-4">
                    <a href="#" className="hover:underline">Trang chủ</a>
                    <a href="#" className="hover:underline">Sản phẩm</a>
                    <a href="#" className="hover:underline">Liên hệ</a>
                </div>
            </div>
        </nav>
    );
}