// Lôi 4 mảnh ghép từ Bài 3 ra để dùng
import Container from "./components/Container";
import Button from "./components/Button";
import Input from "./components/Input";
import Card from "./components/Card";

export default function Home() {
  return (
    <Container>
      <section className="text-center py-20 bg-gray-100 mb-10 rounded-xl">
        <h1 className="text-4xl font-bold mb-4">Xin chào, đây là trang web của tôi</h1>
        <p className="mb-6">Đoạn văn này dùng để mô tả ngắn gọn về website.</p>

    
        <Button text="Bấm vào đây để khám phá" />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold">Các tính năng:</h2>

        <Card title="Tính năng số 1: Tốc độ cao" />
        <Card title="Tính năng số 2: Giao diện đẹp" />


        <div className="mt-4">
          <p>Để lại email của bạn:</p>
          <Input />
        </div>
      </section>

    </Container>
  );
}