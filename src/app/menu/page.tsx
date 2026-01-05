import { MenuSection } from "@/components/sections/menu-section";
import { Metadata } from "next";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Menu | Kanto Freestyle Breakfast",
  description: "Explore our gourmet breakfast menu featuring Tapa, Pancakes, Coffee, and more. Available 24/7.",
};

const menuCategories = [
  {
    id: "breakfast-brunch",
    title: "Breakfast & Brunch",
    items: [
      {
        name: "New Zealand Beef Tapa",
        description: "Marinated beef strips served with garlic rice, two eggs, and tomato pesto.",
        price: "₱230",
        tags: ["Bestseller", "Chef's Choice"],
      },
      {
        name: "Kanto Tocino",
        description: "Sweet cured pork served with garlic rice, two eggs, and tomato pesto.",
        price: "₱190",
      },
      {
        name: "Vigan Longganisa",
        description: "Authentic Ilocos garlic sausages served with garlic rice, two eggs, and tomato pesto.",
        price: "₱190",
      },
      {
        name: "Pancakes with Bacon & Eggs",
        description: "Fluffy pancakes served with crispy bacon and two eggs any style.",
        price: "₱210",
        tags: ["Classic"],
      },
      {
        name: "Eggs Benedict",
        description: "Poached eggs and ham on toasted pandesal with hollandaise sauce.",
        price: "₱220",
      },
      {
        name: "Champorado with Tuyo Flakes",
        description: "Rich chocolate rice porridge topped with salted fish flakes.",
        price: "₱150",
        tags: ["Comfort Food"],
      },
    ],
  },
  {
    id: "lunch-dinner",
    title: "Lunch & Dinner",
    items: [
      {
        name: "Crispy Corned Beef",
        description: "House-made corned beef fried to perfection, served with garlic rice and eggs.",
        price: "₱210",
        tags: ["Must Try"],
      },
      {
        name: "Honey Garlic Chicken",
        description: "Fried chicken glazed in sweet and savory honey garlic sauce.",
        price: "₱240",
      },
      {
        name: "Roast Beef",
        description: "Slow-roasted beef slices with mushroom gravy and mashed potatoes.",
        price: "₱280",
        tags: ["Hearty"],
      },
      {
        name: "Kare-Kare",
        description: "Beef tripe and vegetables in savory peanut sauce, served with bagoong.",
        price: "₱260",
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    items: [
      {
        name: "Deep Fried Oreos",
        description: "Oreos dipped in pancake batter and fried, served with vanilla sauce.",
        price: "₱120",
        tags: ["Popular"],
      },
      {
        name: "Scramble Pancakes",
        description: "Pink pancakes topped with chocolate syrup, marshmallows, and milk powder.",
        price: "₱160",
        tags: ["Sweet"],
      },
    ],
  },
  {
    id: "coffee-drinks",
    title: "Coffee & Drinks",
    items: [
      {
        name: "Kapeng Barako",
        description: "Strong, locally sourced Batangas coffee.",
        price: "₱90",
      },
      {
        name: "Iced Caramel Macchiato",
        description: "Espresso with vanilla syrup, milk, and caramel drizzle.",
        price: "₱140",
      },
      {
        name: "Fresh Fruit Shake",
        description: "Choice of Mango, Watermelon, or Banana.",
        price: "₱120",
      },
    ],
  },
  {
    id: "kids-menu",
    title: "Kids’ Menu",
    items: [
      {
        name: "Kiddie Spaghetti",
        description: "Sweet style spaghetti with hotdogs and cheese.",
        price: "₱150",
      },
      {
        name: "Chicken Fingers",
        description: "Breaded chicken strips served with fries and dip.",
        price: "₱160",
      },
    ],
  },
];

export default function MenuPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="bg-background py-16 text-center text-foreground">
        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Our Menu</h1>
        <p className="text-lg opacity-90 max-w-2xl mx-auto px-4">
          Gourmet breakfast favorites and comfort food classics, available all day and night.
        </p>
        <div className="flex flex-wrap justify-center gap-2 mt-6">
            <Badge variant="outline" className="border-primary text-primary">Dine-in</Badge>
            <Badge variant="outline" className="border-primary text-primary">Takeout</Badge>
            <Badge variant="outline" className="border-primary text-primary">Delivery</Badge>
        </div>
      </div>

      <nav className="sticky top-16 z-40 bg-background/95 backdrop-blur border-b overflow-x-auto py-4">
        <div className="container px-4 flex gap-4 min-w-max">
            {menuCategories.map((category) => (
                <a 
                    key={category.id} 
                    href={`#${category.id}`}
                    className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap"
                >
                    {category.title}
                </a>
            ))}
        </div>
      </nav>

      <div className="container px-4 py-8 space-y-8">
        {menuCategories.map((category) => (
          <MenuSection
            key={category.id}
            id={category.id}
            title={category.title}
            items={category.items}
          />
        ))}
      </div>
      
      <div className="bg-muted py-12 text-center">
        <p className="text-muted-foreground text-sm">
            Prices are subject to change without prior notice. <br/>
            Price range: ₱200–400 per person. Cash only.
        </p>
      </div>
    </div>
  );
}
