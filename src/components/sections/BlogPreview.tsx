"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

const posts = [
    {
        title: "5 Tips for a Brighter Smile",
        category: "Dental Health",
        image: "/blog-1.jpg", // Placeholder
    },
    {
        title: "Why Regular Checkups Matter",
        category: "Prevention",
        image: "/blog-2.jpg", // Placeholder
    },
    {
        title: "Understanding Invisalign",
        category: "Orthodontics",
        image: "/blog-3.jpg", // Placeholder
    },
];

export function BlogPreview() {
    return (
        <section id="blog" className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Blog</h2>
                    <Button variant="link" className="text-primary" asChild>
                        <Link href="/blog">View all posts</Link>
                    </Button>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {posts.map((post, index) => (
                        <div key={index} className="group cursor-pointer">
                            <div className="relative h-64 w-full mb-4 rounded-2xl overflow-hidden bg-gray-100">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="space-y-2">
                                <span className="text-xs font-bold text-primary uppercase tracking-wider">{post.category}</span>
                                <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                                    {post.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
