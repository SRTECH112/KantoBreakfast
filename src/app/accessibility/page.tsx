import { Metadata } from "next";
import { Accessibility, Baby, Bath, Car, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Accessibility | Kanto Freestyle Breakfast",
  description: "Information about accessibility features at Kanto Freestyle Breakfast Mandaluyong. Wheelchair access, parking, and kid-friendly amenities.",
};

export default function AccessibilityPage() {
  const accessibilityFeatures = [
    {
      title: "Wheelchair Accessibility",
      description: "Our main entrance is street-level and wheelchair accessible. We have ample space between tables to accommodate wheelchairs.",
      icon: Accessibility,
    },
    {
      title: "Parking",
      description: "Street parking is available directly in front of the restaurant. Staff can assist with directions to nearby parking spots if street parking is full.",
      icon: Car,
    },
    {
      title: "Restrooms",
      description: "Our restrooms are located on the ground floor and are accessible for all guests.",
      icon: Bath,
    },
    {
      title: "Kid-Friendly",
      description: "We welcome families! We have high chairs available and a kid-friendly menu section.",
      icon: Baby,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <section className="bg-secondary py-16 text-center text-secondary-foreground">
        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Accessibility</h1>
        <p className="text-lg opacity-90 max-w-2xl mx-auto px-4">
          We strive to make Kanto Freestyle Breakfast welcoming and accessible to everyone.
        </p>
      </section>

      <section className="py-20">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {accessibilityFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-border/50 shadow-sm">
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-16 max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-2xl font-bold font-serif">Need Special Assistance?</h2>
            <p className="text-muted-foreground">
              If you have specific requirements or need assistance upon arrival, please don't hesitate to contact us in advance or ask our staff. We are here to help!
            </p>
            <Button asChild>
                <Link href="/contact" className="gap-2">
                    Contact Us <ArrowRight className="h-4 w-4" />
                </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
