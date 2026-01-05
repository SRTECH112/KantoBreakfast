import { Hero } from "@/components/sections/hero";
import { ServiceCard } from "@/components/cards/service-card";
import { MenuSection } from "@/components/sections/menu-section";
import { ReviewCard } from "@/components/cards/review-card";
import { CTASection } from "@/components/sections/cta-section";
import { Coffee, Moon, Sun, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  const features = [
    {
      title: "Gourmet Coffee",
      description: "Start your day (or night) with our premium coffee blends and handcrafted beverages.",
      icon: Coffee,
    },
    {
      title: "All-Day Breakfast",
      description: "Craving pancakes at midnight? We serve your breakfast favorites 24 hours a day.",
      icon: Sun,
    },
    {
      title: "Late Night Comfort",
      description: "The perfect spot for late-night cravings, study sessions, or hanging out with friends.",
      icon: Moon,
    },
    {
      title: "Sweet Cravings",
      description: "Indulge in our famous desserts like deep-fried oreos and pancakes.",
      icon: UtensilsCrossed,
    },
  ];

  const featuredMenu = [
    {
      name: "New Zealand Beef Tapa",
      description: "Served with garlic rice, two eggs, and tomato pesto.",
      price: "₱230",
      tags: ["Bestseller", "Breakfast"],
    },
    {
      name: "Chocnut Champorado",
      description: "Rich chocolate rice porridge topped with tuyo flakes and condensed milk.",
      price: "₱150",
      tags: ["Popular", "Sweet"],
    },
    {
      name: "Crispy Corned Beef",
      description: "House-made corned beef fried to perfection, served with garlic rice and eggs.",
      price: "₱210",
      tags: ["Must Try"],
    },
  ];

  const reviews = [
    {
      name: "Maria Santos",
      rating: 5,
      date: "2 days ago",
      text: "Best breakfast spot in Mandaluyong! The beef tapa is to die for. Love the cozy vibe even at 2 AM.",
      source: "Google Reviews",
    },
    {
      name: "James Reyes",
      rating: 4,
      date: "1 week ago",
      text: "Great food and affordable prices. It gets a bit crowded during peak hours but definitely worth the wait.",
      source: "Facebook",
    },
    {
      name: "Patricia Lim",
      rating: 5,
      date: "3 weeks ago",
      text: "My go-to place for late night study sessions. The coffee is strong and the wifi is decent. Highly recommend!",
      source: "Google Reviews",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold font-serif mb-4">Why Kanto Freestyle?</h2>
            <p className="text-muted-foreground">
              More than just breakfast. We offer a complete dining experience that fits your schedule.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <ServiceCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu Preview */}
      <section className="bg-background py-20">
        <MenuSection title="Crowd Favorites" items={featuredMenu} />
        <div className="container px-4 md:px-6 text-center mt-8">
            <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <Link href="/menu">View Full Menu</Link>
            </Button>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
             <div className="max-w-2xl">
                <h2 className="text-3xl font-bold font-serif mb-4">What Our Customers Say</h2>
                <div className="flex items-center gap-2 text-primary">
                    <span className="text-2xl font-bold">4.4</span>
                    <div className="flex">
                        {[1,2,3,4].map(i => <span key={i} className="text-accent fill-accent">★</span>)}
                        <span className="text-accent/50">★</span>
                    </div>
                    <span className="text-muted-foreground text-sm">(1,000+ Reviews)</span>
                </div>
            </div>
            <Button asChild variant="ghost" className="text-primary hover:text-primary/80">
                <Link href="/reviews">Read More Reviews &rarr;</Link>
            </Button>
          </div>
         
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <ReviewCard key={index} {...review} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Visit?"
        description="We are open 24/7 to serve you. No reservations needed for walk-ins, but recommended for large groups."
        primaryAction={{ label: "Get Directions", href: "/contact" }}
        secondaryAction={{ label: "View Menu", href: "/menu" }}
      />
    </div>
  );
}
