import { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Kanto Freestyle Breakfast",
  description: "Learn about Kanto Freestyle Breakfast, our story, and our mission to serve gourmet breakfast at affordable prices 24/7.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-secondary py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none"></div>
        <div className="container relative z-20 px-4 md:px-6 text-center text-secondary-foreground">
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6">Our Story</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
            Redefining the breakfast experience in Metro Manila, one plate at a time.
          </p>
        </div>
      </section>

      {/* The Concept Section */}
      <section className="py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold font-serif text-primary">Freestyle Breakfast</h2>
              <p className="text-muted-foreground leading-relaxed">
                Kanto Freestyle Breakfast started with a simple idea: why should gourmet breakfast be expensive and limited to mornings? We wanted to change the perception of "kanto" (street corner) dining by elevating it without losing its soul.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our "freestyle" concept allows you to build your own breakfast plate or choose from our chef-crafted signatures. Whether you're craving Tapa at 2 PM or Pancakes at 2 AM, we've got you covered.
              </p>
            </div>
            <div className="relative h-96 bg-muted rounded-xl overflow-hidden">
               {/* Placeholder for an image of the restaurant interior or food */}
               <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-muted/50">
                  <span className="italic">Restaurant Interior Image</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Vibe Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
             <div className="order-2 md:order-1 relative h-96 bg-muted rounded-xl overflow-hidden">
               {/* Placeholder for an image of people dining */}
               <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-muted/50">
                  <span className="italic">Crowd & Atmosphere Image</span>
               </div>
            </div>
            <div className="order-1 md:order-2 space-y-6">
              <h2 className="text-3xl font-bold font-serif text-primary">Cozy & Casual</h2>
              <p className="text-muted-foreground leading-relaxed">
                We designed our space to be a home away from home. It's not just a restaurant; it's a community hub.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-accent mt-2" />
                  <div>
                    <strong className="block text-foreground">For Everyone</strong>
                    <span className="text-muted-foreground text-sm">From students pulling all-nighters to families enjoying a Sunday brunch.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-accent mt-2" />
                  <div>
                     <strong className="block text-foreground">No Dress Code</strong>
                     <span className="text-muted-foreground text-sm">Come as you are. We care about feeding you good food, not what you wear.</span>
                  </div>
                </li>
                 <li className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-accent mt-2" />
                  <div>
                     <strong className="block text-foreground">Open Kitchen</strong>
                     <span className="text-muted-foreground text-sm">See the magic happen. Our open kitchen layout adds to the energetic vibe.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground text-center">
         <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold font-serif mb-6">Come Dining With Us</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Whether it's your first time or your fiftieth, we're always happy to serve you.
            </p>
            <Button asChild size="lg" variant="secondary">
                <Link href="/menu">Check Out Our Menu</Link>
            </Button>
         </div>
      </section>
    </div>
  );
}
