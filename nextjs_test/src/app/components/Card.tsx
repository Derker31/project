export default function Card({ title }: { title: string }) {
    return (
        <div className="border border-gray-300 p-4 rounded-lg shadow">
            <h2 className="font-bold text-xl">{title}</h2>
        </div>
    );
}