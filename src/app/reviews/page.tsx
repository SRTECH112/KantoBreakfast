import { Metadata } from "next";
import { ReviewCard } from "@/components/cards/review-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reviews | Kanto Freestyle Breakfast",
  description: "Read what our customers are saying about Kanto Freestyle Breakfast. Rated 4.4 stars from over 1,000+ reviews.",
};

export default function ReviewsPage() {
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
    {
      name: "Miguel Tan",
      rating: 5,
      date: "1 month ago",
      text: "I love the pancakes! So fluffy and the syrup is just right. Staff is super friendly too.",
      source: "Zomato",
    },
     {
      name: "Sarah D.",
      rating: 4,
      date: "2 months ago",
      text: "Good comfort food. The tocino is sweet and tender. Just wish the parking was easier, but the guard helps.",
      source: "TripAdvisor",
    },
    {
      name: "John Doe",
      rating: 5,
      date: "3 months ago",
      text: "Value for money is excellent. You get gourmet quality for carinderia prices. A gem in Mandaluyong.",
      source: "Google Reviews",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <section className="bg-secondary py-16 text-center text-secondary-foreground">
        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Customer Reviews</h1>
        <div className="flex flex-col items-center gap-2 mt-6">
            <div className="flex items-center gap-2">
                <span className="text-4xl font-bold">4.4</span>
                <div className="flex text-2xl">
                    {[1,2,3,4].map(i => <span key={i} className="text-accent">★</span>)}
                    <span className="text-accent/50">★</span>
                </div>
            </div>
            <p className="opacity-90">Based on 1,000+ reviews across Google, Facebook, and TripAdvisor</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container px-4 md:px-6">
            <div className="mb-8 p-4 bg-muted/50 rounded-lg border flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h3 className="font-bold text-lg">Have you dined with us?</h3>
                    <p className="text-sm text-muted-foreground">Share your experience and help others find us.</p>
                </div>
                <div className="flex gap-4">
                     <Button variant="outline" asChild>
                        <Link href="#" target="_blank">Write a Review</Link>
                     </Button>
                </div>
            </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {reviews.map((review, index) => (
              <div key={index} className="break-inside-avoid">
                 <ReviewCard {...review} />
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
             <Button variant="ghost" disabled>
                Load More Reviews
             </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
