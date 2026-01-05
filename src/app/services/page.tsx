import { Metadata } from "next";
import { ServiceCard } from "@/components/cards/service-card";
import { Utensils, ShoppingBag, Truck, Trees, UserCheck, Moon, Clock } from "lucide-react";
import { CTASection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Services | Kanto Freestyle Breakfast",
  description: "Dine-in, takeout, delivery, and 24/7 service. Experience the best of Kanto Freestyle Breakfast in Mandaluyong.",
};

export default function ServicesPage() {
  const services = [
    {
      title: "Dine-In",
      description: "Enjoy our cozy and trendy atmosphere. Perfect for hanging out with friends or a casual meal with family.",
      icon: Utensils,
    },
    {
      title: "Takeout",
      description: "On the go? Grab your favorite breakfast dishes and enjoy them wherever you are.",
      icon: ShoppingBag,
    },
    {
      title: "Delivery",
      description: "Stay comfortable at home. We deliver your favorite comfort food right to your doorstep.",
      icon: Truck,
    },
    {
      title: "Outdoor Seating",
      description: "Al fresco dining available for those who prefer the fresh air and street vibes.",
      icon: Trees,
    },
    {
      title: "Table Service",
      description: "Friendly and attentive staff ready to serve you with a smile.",
      icon: UserCheck,
    },
    {
      title: "Late-Night Food",
      description: "We are the ultimate destination for your midnight cravings and post-party meals.",
      icon: Moon,
    },
    {
      title: "Quick Bites",
      description: "In a rush? We have options that are quick to prepare but still delicious.",
      icon: Clock,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-secondary py-16 text-center text-secondary-foreground">
        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Our Services</h1>
        <p className="text-lg opacity-90 max-w-2xl mx-auto px-4">
          Quality service around the clock. Here's how we serve you.
        </p>
      </section>

      <section className="py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Experience Kanto Freestyle"
        description="Visit us today or order online for a taste of gourmet breakfast comfort."
        primaryAction={{ label: "View Menu", href: "/menu" }}
        secondaryAction={{ label: "Contact Us", href: "/contact" }}
      />
    </div>
  );
}
