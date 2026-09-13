import { NextResponse } from 'next/server';

type PaymentStatus = 'pending' | 'paid';

const paymentStatusMap = new Map<string, {
    status: PaymentStatus;
    amount: number;
    orderCode: string;
    updatedAt: string;
}>();

function normalizeString(value: unknown) {
    return String(value ?? '').trim().toLowerCase();
}

type PaymentCallbackBody = Record<string, string | number | undefined>;

function getCandidateOrderCodes(body: PaymentCallbackBody): string[] {
    const candidateValues = [
        body.orderCode,
        body.reference,
        body.referenceCode,
        body.id,
        body.transactionId,
        body.invoice,
    ];

    return Array.from(
        new Set(
            candidateValues
                .map((value) => String(value ?? '').trim())
                .filter(Boolean)
        )
    );
}

function getPaymentStatusFromBody(body: PaymentCallbackBody): {
    orderCode: string;
    amount: number;
    status: PaymentStatus;
} {
    const statusValue = normalizeString(
        body.status ?? body.transactionStatus ?? body.transferStatus ?? body.bankStatus ?? body.desc ?? body.message
    );

    const codeValue = normalizeString(body.code ?? body.resultCode ?? body.responseCode ?? body.errorCode);
    const amountValue = Number(body.amount ?? body.transferAmount ?? body.totalAmount ?? body.money ?? body.amountValue ?? 0);
    const orderCodeCandidates = getCandidateOrderCodes(body);
    const orderCodeValue = orderCodeCandidates[0] || `SEPAY-${Date.now()}`;

    const isPaid =
        codeValue === '00' ||
        statusValue === 'success' ||
        statusValue === 'paid' ||
        statusValue === 'completed' ||
        statusValue.includes('success') ||
        statusValue.includes('thành công') ||
        String(body.desc ?? body.message ?? '').toLowerCase().includes('thanh toan') ||
        String(body.desc ?? body.message ?? '').toLowerCase().includes('thành công');

    return {
        orderCode: orderCodeValue || `SEPAY-${Date.now()}`,
        amount: Number.isFinite(amountValue) ? amountValue : 0,
        status: isPaid ? 'paid' : 'pending',
    };
}

export async function POST(request: Request) {
    try {
        const rawText = await request.text();
        let body: PaymentCallbackBody = {};

        if (rawText) {
            try {
                body = JSON.parse(rawText);
            } catch {
                const params = new URLSearchParams(rawText);
                body = Object.fromEntries(params.entries());
            }
        }

        const payment = getPaymentStatusFromBody(body);
        const keysToStore = Array.from(new Set([payment.orderCode, ...getCandidateOrderCodes(body)]));

        keysToStore.forEach((key) => {
            paymentStatusMap.set(key, {
                ...payment,
                orderCode: key,
                updatedAt: new Date().toISOString(),
            });
        });

        return NextResponse.json({
            success: true,
            status: payment.status,
            orderCode: payment.orderCode,
            amount: payment.amount,
            message: payment.status === 'paid' ? 'Thanh toán thành công' : 'Đang chờ xác nhận thanh toán',
        });
    } catch (error) {
        console.error('SePay callback error:', error);
        return NextResponse.json({ success: false, message: 'SePay callback failed' }, { status: 500 });
    }
}

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const orderCode = searchParams.get('orderCode') ?? '';

    if (!orderCode) {
        return NextResponse.json({ status: 'pending', orderCode: '', amount: 0 });
    }

    const payment = paymentStatusMap.get(orderCode);

    return NextResponse.json(
        payment ?? {
            status: 'pending',
            orderCode,
            amount: 0,
            updatedAt: new Date().toISOString(),
        }
    );
}
