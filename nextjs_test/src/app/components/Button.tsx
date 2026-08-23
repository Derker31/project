export default function Button({ text }: { text: string }) {
    return <button className="bg-blue-500 text-white p-2 rounded">{text}</button>;
}