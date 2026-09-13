// app/api/route.ts
import { NextResponse } from 'next/server';
import { appendToSheet } from '../../../../lib/google'; // Đảm bảo đường dẫn này khớp với project của bạn

export async function POST(request: Request) {
    try {
        // 1. Lấy toàn bộ dữ liệu từ form gửi lên
        const body = await request.json();

        // 2. Trích xuất đúng các trường cần thiết
        const {
            name,
            position,
            company,
            companySelect, // Lấy thêm trường này đề phòng khách chọn từ danh sách dropdown
            phone,
            email,
            promoCode
        } = body;

        // Gộp chung công ty (nếu khách nhập tay thì lấy company, nếu chọn dropdown thì lấy companySelect)
        const finalCompany = company || companySelect || '';

        // 3. Đóng gói thành mảng 6 phần tử tương ứng với 6 cột (A -> F)
        const data = [
            name || '',          // Cột A: Họ và tên
            position || '',      // Cột B: Chức vụ
            finalCompany,        // Cột C: Công ty
            phone || '',         // Cột D: Số điện thoại
            email || '',         // Cột E: email
            promoCode || ''      // Cột F: Mã khuyến mãi
        ];

        // 4. Đẩy lên Google Sheets
        await appendToSheet(data);

        return NextResponse.json({ success: true, message: 'Đã lưu thành công' });
    } catch (error) {
        console.error('Lỗi API lưu sheet:', error);
        return NextResponse.json({ success: false, message: 'Lỗi máy chủ' }, { status: 500 });
    }
}