import { Button } from "@/components/ui/button";

const posts = [
    {
        title: "5 Tips for a Brighter Smile",
        category: "Dental Health",
        date: "Dec 1, 2025",
    },
    {
        title: "Why Regular Checkups Matter",
        category: "Prevention",
        date: "Nov 28, 2025",
    },
    {
        title: "Understanding Invisalign",
        category: "Orthodontics",
        date: "Nov 20, 2025",
    },
    {
        title: "The Truth About Flossing",
        category: "Hygiene",
        date: "Nov 15, 2025",
    },
];

export default function BlogPage() {
    return (
        <div className="container mx-auto px-4 py-20">
            <h1 className="text-4xl font-bold text-accent mb-12 text-center">Our Blog</h1>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post, index) => (
                    <div key={index} className="bg-white p-6 rounded-3xl shadow-lg border border-blue-50 hover:shadow-xl transition-shadow cursor-pointer">
                        <div className="h-48 bg-blue-50 rounded-2xl mb-6 flex items-center justify-center text-primary/40 font-bold">
                            [Blog Image]
                        </div>
                        <span className="text-xs font-bold text-primary uppercase tracking-wider">{post.category}</span>
                        <h2 className="text-xl font-bold text-accent mt-2 mb-4">{post.title}</h2>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>{post.date}</span>
                            <Button variant="link" className="p-0 h-auto text-primary">Read More</Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
