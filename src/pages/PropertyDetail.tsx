import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";
import { ArrowLeft, MapPin, Check } from "lucide-react";

interface Property {
  id: string;
  title: string;
  tag: string;
  property_type: string;
  category: string;
  location: string;
  pricing: string;
  possession: string;
  size: string;
  land_parcel: string;
  highlights: string;
  pricing_details: string;
  location_advantages: string;
  special_features: string;
  photos: string[];
  videos: string[];
}

const PropertyDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [showEnquiry, setShowEnquiry] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from("properties").select("*").eq("id", id).single();
      if (data) setProperty(data as Property);
      setLoading(false);
    };
    fetch();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Navbar /><p>Loading...</p></div>;
  if (!property) return <div className="min-h-screen"><Navbar /><div className="pt-28 text-center"><p>Property not found.</p><Link to="/properties" className="text-primary underline mt-4 inline-block">Back to Properties</Link></div><Footer /></div>;

  const highlights = property.highlights?.split("\n").filter(Boolean) || [];
  const locationAdvantages = property.location_advantages?.split("\n").filter(Boolean) || [];
  const specialFeatures = property.special_features?.split("\n").filter(Boolean) || [];
  const pricingRows = property.pricing_details?.split("\n").filter(Boolean).map((line) => {
    const parts = line.split(":");
    return { label: parts[0]?.trim(), value: parts.slice(1).join(":").trim() };
  }) || [];

  const mainImage = property.photos?.[0] || "/placeholder.svg";

  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="pt-20 pb-16 bg-background">
        <div className="container mx-auto px-6">
          <Link to="/properties" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm mb-6 mt-4">
            <ArrowLeft className="w-4 h-4" /> Back to Properties
          </Link>

          {/* Main Image with Badge */}
          <div className="relative rounded-2xl overflow-hidden mb-8">
            {property.tag && (
              <span className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
                {property.tag}
              </span>
            )}
            <img src={mainImage} alt={property.title} className="w-full h-64 md:h-96 object-cover" />
          </div>

          {/* Photo Gallery */}
          {property.photos && property.photos.length > 1 && (
            <div className="flex gap-3 overflow-x-auto mb-8 pb-2">
              {property.photos.map((url, i) => (
                <img key={i} src={url} alt="" className="w-24 h-24 rounded-lg object-cover border border-border flex-shrink-0" />
              ))}
            </div>
          )}

          {/* Title & Basic Info */}
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">{property.title}</h1>
          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
            <MapPin className="w-4 h-4" /> {property.location}
          </div>
          <p className="text-primary font-medium mb-6">{property.category}</p>

          {/* Pricing */}
          <div className="font-display text-3xl md:text-4xl font-bold text-accent mb-6">{property.pricing}</div>

          {/* Quick Info Cards */}
          <div className="flex flex-wrap gap-4 mb-8">
            {property.size && (
              <div className="bg-secondary rounded-xl px-5 py-3">
                <p className="text-xs text-muted-foreground">Size</p>
                <p className="font-semibold text-foreground">{property.size}</p>
              </div>
            )}
            {property.possession && (
              <div className="bg-secondary rounded-xl px-5 py-3">
                <p className="text-xs text-muted-foreground">Possession</p>
                <p className="font-semibold text-foreground">{property.possession}</p>
              </div>
            )}
            {property.land_parcel && (
              <div className="bg-secondary rounded-xl px-5 py-3">
                <p className="text-xs text-muted-foreground">Land Parcel</p>
                <p className="font-semibold text-foreground">{property.land_parcel}</p>
              </div>
            )}
          </div>

          {/* Enquire Now Button */}
          <button
            onClick={() => setShowEnquiry(true)}
            className="w-full md:w-auto px-12 py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity mb-10"
          >
            Enquire Now
          </button>

          {/* Highlights */}
          {highlights.length > 0 && (
            <div className="mb-10">
              <h2 className="font-display text-xl font-bold text-foreground mb-4">Highlights</h2>
              <ul className="space-y-2">
                {highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" /> {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Location Advantages */}
          {locationAdvantages.length > 0 && (
            <div className="mb-10">
              <h2 className="font-display text-xl font-bold text-foreground mb-4">Location Advantages</h2>
              <ul className="space-y-2">
                {locationAdvantages.map((l, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" /> {l}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Special Features */}
          {specialFeatures.length > 0 && (
            <div className="mb-10">
              <h2 className="font-display text-xl font-bold text-foreground mb-4">Special Features</h2>
              <ul className="space-y-2">
                {specialFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Pricing Details */}
          {pricingRows.length > 0 && (
            <div className="mb-10">
              <h2 className="font-display text-xl font-bold text-foreground mb-4">Pricing Details</h2>
              <div className="space-y-3">
                {pricingRows.map((r, i) => (
                  <div key={i} className="flex items-center justify-between bg-secondary rounded-xl px-5 py-3">
                    <span className="text-muted-foreground text-sm">{r.label}</span>
                    <span className="font-display font-semibold text-foreground">{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Videos */}
          {property.videos && property.videos.length > 0 && (
            <div className="mb-10">
              <h2 className="font-display text-xl font-bold text-foreground mb-4">Videos</h2>
              <div className="grid gap-4">
                {property.videos.map((url, i) => (
                  <video key={i} controls className="w-full rounded-xl" src={url} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer />
      <EnquiryModal isOpen={showEnquiry} onClose={() => setShowEnquiry(false)} propertyTitle={property.title} />
    </div>
  );
};

export default PropertyDetail;
