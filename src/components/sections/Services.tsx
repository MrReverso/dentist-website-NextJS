"use client";

import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Clock, Heart } from "lucide-react";

const services = [
    {
        icon: Sparkles,
        title: "Teeth Whitening",
        description: "Professional whitening treatments for a brighter, more confident smile.",
        price: "From $199",
    },
    {
        icon: ShieldCheck,
        title: "Preventive Care",
        description: "Regular checkups and cleanings to maintain optimal oral health.",
        price: "From $99",
    },
    {
        icon: Clock,
        title: "Emergency Dental",
        description: "Same-day appointments for urgent dental needs and pain relief.",
        price: "Consultation",
    },
    {
        icon: Heart,
        title: "Cosmetic Dentistry",
        description: "Veneers, bonding, and makeovers designed just for you.",
        price: "Custom",
    },
];

export function Services() {
    return (
        <section id="services" className="py-24 bg-secondary/30 relative overflow-hidden">
            {/* Decorative Blob */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-white/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-16 space-y-4">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm">Our Expertise</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-accent">Comprehensive Dental Services</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        We combine advanced technology with a gentle touch to provide the best care for your smile.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-[2rem] shadow-xl shadow-blue-900/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group border border-blue-50"
                        >
                            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <service.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-accent">{service.title}</h3>
                            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                                {service.description}
                            </p>
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                                <span className="font-semibold text-primary">{service.price}</span>
                                <button className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                    →
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
