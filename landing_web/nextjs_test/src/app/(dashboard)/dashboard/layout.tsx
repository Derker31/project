import Slidebar from "@/app/components/Slidebar";
import React from "react";

export default function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="min-h-screen">
            <header className="h-16 bg-black text-white flex items-center px-6">
                Dashboard Header
            </header>
            <div className="flex">
                <Slidebar />
                <main className="flex-1 p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
