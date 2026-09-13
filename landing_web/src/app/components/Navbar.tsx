'use client'
import Image from 'next/image';
import React, { useState } from 'react';
import buttonHead from '@/app/assets/nut-header.webp';
import Link from 'next/link';

const navItems = [
    { id: 1, label: 'Bối cảnh', href: '#context' },
    { id: 2, label: 'Lịch trình', href: '#schedule' },
    { id: 3, label: 'Diễn giả', href: '#intro' },
    { id: 4, label: 'Lợi ích', href: '#benefit' },
    { id: 5, label: 'Nhà tài trợ', href: '#invester' }
];

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const targetId = href.replace('#', '');
        const element = document.getElementById(targetId);

        if (element) {
            const headerOffset = 80;
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
                top: elementPosition - headerOffset,
                behavior: 'smooth',
            });
        }

        setIsMobileMenuOpen(false);
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#072D87] backdrop-blur-md ">
            <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
                <a href="#" className="">
                    <Image
                        src="/logo-founderup.webp"
                        alt="LogoHeader"
                        width={100}
                        height={50}
                    />
                </a>

                <div className="hidden md:flex space-x-4 gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-md font-bold text-white hover:text-foreground transition-colors"
                            onClick={(e) => handleScroll(e, item.href)}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                <a href="#" className="hidden md:block relative w-[160px] h-[50px]">
                    <Image
                        src={buttonHead}
                        alt="ButtonHeader"
                        fill
                        className="object-contain"
                    />
                </a>

                <div className="md:hidden">
                    <button
                        className="text-white p-2 text-xl"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? '✕' : '☰'}
                    </button>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="md:hidden bg-[#072D87] border-t border-white/20 px-4 pt-2 pb-4 space-y-2 shadow-lg">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="block text-md font-bold text-white hover:text-blue-300 py-2"
                            onClick={(e) => handleScroll(e, item.href)}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <a href="#" className="relative w-[160px] h-[50px] mx-auto block">
                        <Image
                            src={buttonHead}
                            alt="ButtonHeader"
                            fill
                            className="object-contain"
                        />
                    </a>
                </div>
            )}
        </nav>
    );
}

export default Navbar;