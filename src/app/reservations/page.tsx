"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Users, Clock, CheckCircle } from "lucide-react";

export default function ReservationsPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <section className="bg-secondary py-16 text-center text-secondary-foreground">
        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Reservations</h1>
        <p className="text-lg opacity-90 max-w-2xl mx-auto px-4">
          Secure your spot at Kanto Freestyle Breakfast. 
        </p>
      </section>

      <section className="py-20">
        <div className="container px-4 md:px-6 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="p-6 bg-muted/50 rounded-lg border text-center">
              <Clock className="h-8 w-8 mx-auto mb-4 text-primary" />
              <h3 className="font-bold mb-2">Walk-ins Welcome</h3>
              <p className="text-sm text-muted-foreground">
                We keep most of our tables open for walk-ins. Reservations are recommended for groups of 6 or more.
              </p>
            </div>
             <div className="p-6 bg-muted/50 rounded-lg border text-center">
              <Calendar className="h-8 w-8 mx-auto mb-4 text-primary" />
              <h3 className="font-bold mb-2">Advance Booking</h3>
              <p className="text-sm text-muted-foreground">
                Please book at least 24 hours in advance to ensure availability.
              </p>
            </div>
             <div className="p-6 bg-muted/50 rounded-lg border text-center">
              <Users className="h-8 w-8 mx-auto mb-4 text-primary" />
              <h3 className="font-bold mb-2">Group Dining</h3>
              <p className="text-sm text-muted-foreground">
                Perfect for birthdays, family gatherings, and team lunches.
              </p>
            </div>
          </div>

          <div className="bg-card text-card-foreground border rounded-xl shadow-sm overflow-hidden">
             {isSubmitted ? (
                <div className="p-12 text-center flex flex-col items-center justify-center space-y-6">
                    <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                        <CheckCircle className="h-8 w-8" />
                    </div>
                    <h2 className="text-2xl font-bold font-serif">Reservation Received!</h2>
                    <p className="text-muted-foreground max-w-md">
                        Thank you for your reservation request. We will contact you shortly via phone or email to confirm your booking.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)}>Make Another Reservation</Button>
                </div>
             ) : (
                <div className="p-6 md:p-10">
                    <h2 className="text-2xl font-bold font-serif mb-6 text-black">Book a Table</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" required placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input id="phone" type="tel" required placeholder="0917 123 4567" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email Address</Label>
                                <Input id="email" type="email" required placeholder="john@example.com" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="guests">Number of Guests</Label>
                                <Input id="guests" type="number" min="1" max="20" required placeholder="2" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="date">Date</Label>
                                <Input id="date" type="date" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="time">Time</Label>
                                <Input id="time" type="time" required />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="notes">Special Requests (Optional)</Label>
                            <Textarea id="notes" placeholder="High chair needed, allergies, special occasion, etc." />
                        </div>
                        
                        <Button type="submit" size="lg" className="w-full md:w-auto">
                            Submit Reservation Request
                        </Button>
                        <p className="text-xs text-muted-foreground mt-4">
                            * Submitting this form does not guarantee a reservation. We will contact you to confirm.
                        </p>
                    </form>
                </div>
             )}
          </div>
        </div>
      </section>
    </div>
  );
}
