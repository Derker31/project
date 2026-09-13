"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const menus = [
    {
        name: "products",
        href: "/dashboard/products"
    },
    {
        name: "orders",
        href: "/dashboard/orders"
    },
    {
        name: "dashboard",

        href: "/dashboard"
    },
];
export default function Slidebar() {
    const pathname = usePathname();
    return (
        <aside className="w-64 min-h-[calc(100vh-64px)] bg-gray-100 p-4 text-black">
            <ul>
                {menus.map((menu) => {
                    const active = pathname === menu.href;
                    return (
                        <li key={menu.href}>

                            <Link href={menu.href} className={`block p-3 rounded   ${active ? "text-blue-500" : "hover:bg-gray-700"}`}>
                                {menu.name}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </aside>
    );
}