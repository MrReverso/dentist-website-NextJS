"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center text-white shadow-md">
                        <span className="font-bold text-lg">D</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-primary">Dental Logo</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                        Website For Sale
                    </div>
                    <Link href="/#services" className="text-sm font-medium hover:text-primary transition-colors">
                        Services
                    </Link>
                    <Link href="/#about" className="text-sm font-medium hover:text-primary transition-colors">
                        About Us
                    </Link>
                    <Link href="/blog" className="text-sm font-medium hover:text-primary transition-colors">
                        Blog
                    </Link>
                    <Link href="/book">
                        <Button className="rounded-full px-6">Book Now</Button>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-gray-100 p-4 flex flex-col gap-4 shadow-lg"
                >
                    <Link href="#services" className="text-sm font-medium p-2 hover:bg-gray-50 rounded-md" onClick={() => setIsOpen(false)}>
                        Services
                    </Link>
                    <Link href="#about" className="text-sm font-medium p-2 hover:bg-gray-50 rounded-md" onClick={() => setIsOpen(false)}>
                        About Us
                    </Link>
                    <Link href="#blog" className="text-sm font-medium p-2 hover:bg-gray-50 rounded-md" onClick={() => setIsOpen(false)}>
                        Blog
                    </Link>
                    <Link href="/book">
                        <Button className="w-full rounded-full">Book Now</Button>
                    </Link>
                </motion.div>
            )}
        </nav>
    );
}
