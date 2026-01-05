import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Car } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us | Kanto Freestyle Breakfast",
  description: "Get in touch with Kanto Freestyle Breakfast in Mandaluyong. Find our location, contact details, and parking information.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <section className="bg-secondary py-16 text-center text-secondary-foreground">
        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Contact Us</h1>
        <p className="text-lg opacity-90 max-w-2xl mx-auto px-4">
          Have questions or want to leave feedback? We'd love to hear from you.
        </p>
      </section>

      <section className="py-20">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold font-serif">Get In Touch</h2>
              <p className="text-muted-foreground">
                We are located in the heart of Mandaluyong City. Drop by for a visit or give us a call.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Address</h3>
                    <p className="text-muted-foreground">
                      549 San Joaquin, Mandaluyong City,<br />
                      1550 Metro Manila, Philippines
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Phone</h3>
                    <p className="text-muted-foreground mb-1">(02) 8400 2268</p>
                    <p className="text-sm text-muted-foreground">Available 24/7</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                   <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Opening Hours</h3>
                    <p className="text-muted-foreground">Open 24 Hours Daily</p>
                    <p className="text-sm text-muted-foreground">Breakfast served all day</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                   <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Car className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Parking</h3>
                    <p className="text-muted-foreground">
                        Free parking lot available for customers.<br/>
                        Street parking is also available.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                 <Button asChild size="lg">
                    <Link href="/reservations">Book a Table</Link>
                 </Button>
              </div>
            </div>

            {/* Map */}
            <div className="h-96 lg:h-auto bg-muted rounded-xl overflow-hidden relative">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.370533589466!2d121.0436813153676!3d14.577933989816825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c844288b7761%3A0x6b6946059638c035!2sKanto%20Freestyle%20Breakfast%20-%20Mandaluyong!5e0!3m2!1sen!2sph!4v1677648485252!5m2!1sen!2sph" 
                width="100%" 
                height="100%" 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0"
                title="Kanto Freestyle Breakfast Map"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
