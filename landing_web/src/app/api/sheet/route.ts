import { NextResponse } from 'next/server';
import { appendToSheet } from '../../../../lib/google';
import { supabase } from '../../../../lib/supabase';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, position, company, companySelect, phone, email, promoCode, orderCode, finalTotal } = body;

        const finalCompany = company || companySelect || '';
        const data = [name || '', position || '', finalCompany, phone || '', email || '', promoCode || ''];

        await appendToSheet(data);

        if (orderCode && finalTotal !== undefined) {
            const amount = Number(finalTotal);
            if (!Number.isFinite(amount)) {
                return NextResponse.json({ success: false, message: 'finalTotal không hợp lệ' }, { status: 400 });
            }

            const { error } = await supabase.from('orders').insert({
                order_code: String(orderCode),
                amount,
                status: 'pending'
            });

            if (error) {
                return NextResponse.json({ success: false, message: 'Lưu dữ liệu vào bảng orders thất bại', details: error.message }, { status: 500 });
            }
        }

        return NextResponse.json({ success: true, message: 'Đã lưu thành công' });
    } catch (error) {
        const details = error instanceof Error ? error.message : 'Lỗi máy chủ';
        console.error('Lỗi API lưu sheet:', details);
        return NextResponse.json({ success: false, message: 'Lỗi máy chủ', details }, { status: 500 });
    }
}