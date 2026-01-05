import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-serif font-bold">Kanto Freestyle Breakfast</h3>
            <p className="text-sm text-secondary-foreground/80">
              Gourmet breakfast dishes at specific price points. 24/7 All-Day Breakfast.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/menu" className="hover:text-primary transition-colors">Menu</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/reservations" className="hover:text-primary transition-colors">Reservations</Link></li>
              <li><Link href="/accessibility" className="hover:text-primary transition-colors">Accessibility</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>549 San Joaquin, Mandaluyong City, 1550 Metro Manila</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <a href="tel:+63284002268" className="hover:text-primary">(02) 8400 2268</a>
              </li>
              <li className="flex items-center gap-2">
                 <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">Cash Only</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Hours</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0" />
                <span>Open 24 Hours Daily</span>
              </li>
              <li className="text-secondary-foreground/70 text-xs mt-2">
                * Wait times may vary during peak hours.
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-secondary-foreground/20 mt-12 pt-6 text-center text-sm text-secondary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Kanto Freestyle Breakfast. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
