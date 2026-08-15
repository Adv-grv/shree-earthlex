import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import SEOHead from "@/components/SEOHead";

const categories = ["All", "Residential", "Commercial", "Agricultural", "Industrial"];

interface Property {
  id: string;
  title: string;
  tag: string;
  category: string;
  location: string;
  pricing: string;
  property_type: string;
  photos: string[];
}

const Properties = () => {
  const [active, setActive] = useState("All");
  const [properties, setProperties] = useState<Property[]>([]);

  useEffect(() => {
    supabase.from("properties").select("*").order("sort_order").then(({ data }) => {
      if (data) setProperties(data as Property[]);
    });
  }, []);

  const filtered = active === "All" ? properties : properties.filter((p) => p.property_type === active);

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Properties in Gurugram | Buy Luxury Flats & Floors - SHREEARTHLEX"
        description="Browse premium residential, commercial & agricultural properties in Gurugram. Independent floors, luxury apartments near Dwarka Expressway. RERA approved listings."
        canonical="https://shreearthlex.com/properties"
      />
      <Navbar />
      <section className="pt-28 pb-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-4">
            <span className="section-label">OUR PORTFOLIO</span>
          </div>
          <h1 className="section-title text-center mb-10">All Properties</h1>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                  active === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-muted-foreground border-border hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p) => (
              <PropertyCard
                key={p.id}
                id={p.id}
                image={p.photos?.[0] || "/placeholder.svg"}
                badge={p.tag || ""}
                title={p.title}
                description={p.category || ""}
                location={p.location || ""}
                price={p.pricing || ""}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-20">
              No properties found in this category yet. Check back soon!
            </p>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Properties;
