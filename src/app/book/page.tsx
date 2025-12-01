import { Button } from "@/components/ui/button";

export default function BookPage() {
    return (
        <div className="container mx-auto px-4 py-20 max-w-2xl">
            <h1 className="text-4xl font-bold text-accent mb-8">Book an Appointment</h1>
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-blue-50 space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                    <input type="text" className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <input type="email" className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Preferred Date</label>
                    <input type="date" className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <Button className="w-full rounded-full text-lg py-6">Confirm Booking</Button>
            </div>
        </div>
    );
}
