import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Clock, Star, Coffee, Utensils } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-secondary text-secondary-foreground py-20 md:py-32 overflow-hidden">
        {/* Background Pattern/Image Placeholder */}
        <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-secondary to-secondary/80 pointer-events-none"></div>

      <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent mb-6 backdrop-blur-sm border border-accent/20">
          <Clock className="h-4 w-4" />
          <span>Open 24 Hours Daily</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif tracking-tight mb-6 max-w-4xl">
          Gourmet Breakfast <br className="hidden md:block" />
          <span className="text-primary">Any Time of Day</span>
        </h1>
        
        <p className="text-lg md:text-xl text-secondary-foreground/90 max-w-2xl mb-10 leading-relaxed">
          Experience the cozy, trendy vibe of Kanto Freestyle Breakfast. 
          Serving gourmet breakfast dishes at affordable prices in Mandaluyong.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button asChild size="lg" className="text-base h-12 px-8">
            <Link href="/menu">View Full Menu</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-base h-12 px-8 bg-transparent border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground">
            <Link href="/reservations">Reserve a Table</Link>
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center md:text-left w-full max-w-4xl">
            <div className="flex flex-col items-center md:items-start gap-2">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Coffee className="h-6 w-6" />
                </div>
                <h3 className="font-bold">Great Coffee</h3>
                <p className="text-sm text-secondary-foreground/80">Premium blends to jumpstart your day or night.</p>
            </div>
            <div className="flex flex-col items-center md:items-start gap-2">
                 <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Utensils className="h-6 w-6" />
                </div>
                <h3 className="font-bold">All-Day Dining</h3>
                <p className="text-sm text-secondary-foreground/80">Breakfast, lunch, dinner, and late-night cravings.</p>
            </div>
            <div className="flex flex-col items-center md:items-start gap-2">
                 <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Star className="h-6 w-6" />
                </div>
                <h3 className="font-bold">Top Rated</h3>
                <p className="text-sm text-secondary-foreground/80">4.4/5 Stars from over 1,000+ happy customers.</p>
            </div>
        </div>
      </div>
    </section>
  );
}
