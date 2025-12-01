"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Check, Star, Calendar, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative w-full min-h-[90vh] flex items-center overflow-hidden bg-background">
            {/* Organic Background Shapes */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white rounded-bl-[300px] rounded-tl-[100px] shadow-sm z-0" />
            <div className="absolute top-20 right-20 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm text-primary text-sm font-medium">
                        <Star className="w-4 h-4 fill-current" />
                        <span>Top Rated Dental Clinic</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight text-accent">
                        Specialized <br />
                        <span className="text-primary">Dental Care</span>
                    </h1>

                    <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
                        Tooth pain is an alarm signal. We provide immediate, professional care
                        to ensure your smile stays healthy and bright.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Link href="/book">
                            <Button size="lg" className="rounded-full text-base px-8 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                                Book Appointment
                            </Button>
                        </Link>
                        <div className="flex items-center gap-4 px-6">
                            <div className="flex -space-x-4">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden relative">
                                        <Image
                                            src={`/patient-${i}.jpg`}
                                            alt={`Patient ${i}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className="text-sm">
                                <p className="font-bold text-accent">500+ Patients</p>
                                <p className="text-muted-foreground">Trust us daily</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Image/Visual Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative h-[600px] w-full flex items-center justify-center"
                >
                    <div className="relative w-full h-full max-w-md mx-auto">
                        {/* Main Image with Organic Border */}
                        <div className="w-full h-full bg-gray-200 rounded-t-[200px] rounded-b-[40px] overflow-hidden shadow-2xl relative border-8 border-white">
                            <Image
                                src="/hero-dentist.png"
                                alt="Professional Dentist"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>

                        {/* Floating Cards */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute top-20 -left-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3"
                        >
                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-primary">
                                <Calendar className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Next Available</p>
                                <p className="font-bold text-accent">Today, 2:00 PM</p>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-32 -right-5 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3"
                        >
                            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Emergency?</p>
                                <p className="font-bold text-accent">Call 24/7</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
