"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";

export function Promo() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="bg-gradient-to-br from-primary to-blue-600 rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden text-white">
                    {/* Decorative Background */}
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-400/20 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />

                    <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
                        <div className="order-2 md:order-1 relative h-[400px] w-full">
                            <div className="w-full h-full bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center border border-white/20">
                                <span className="text-white/60">[Promo Image: Dental Kit]</span>
                            </div>
                        </div>

                        <div className="order-1 md:order-2 space-y-8">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold tracking-wider uppercase border border-white/10">
                                Limited Time Offer
                            </span>
                            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                                New Patient Special
                            </h2>
                            <p className="text-lg text-blue-100 leading-relaxed">
                                Join our family today and receive a complimentary
                                <span className="font-bold text-white"> Care Kit</span>
                                (Electric Toothbrush + Whitening Strips) with your first checkup.
                            </p>
                            <div className="flex items-center gap-6">
                                <div className="text-4xl font-bold text-white">$99</div>
                                <div className="text-blue-200 line-through text-xl">$250 Value</div>
                            </div>
                            <Button size="lg" className="rounded-full px-10 bg-white text-primary hover:bg-blue-50 border-0 shadow-lg">
                                Claim Offer
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
