import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import EnquiryModal from "./EnquiryModal";

interface PropertyCardProps {
  id: string;
  image: string;
  badge: string;
  title: string;
  description: string;
  location: string;
  price: string;
}

const PropertyCard = ({ id, image, badge, title, description, location, price }: PropertyCardProps) => {
  const [showEnquiry, setShowEnquiry] = useState(false);

  return (
    <>
      <div className="bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-shadow group">
        <Link to={`/property/${id}`}>
          <div className="relative overflow-hidden h-56">
            <img src={image} alt={title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            {badge && (
              <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                {badge}
              </span>
            )}
          </div>
        </Link>
        <div className="p-5">
          <Link to={`/property/${id}`}>
            <h3 className="font-display text-lg font-semibold text-foreground mb-1 hover:text-primary transition-colors">{title}</h3>
          </Link>
          <p className="text-sm text-muted-foreground mb-1">{description}</p>
          <p className="text-xs text-muted-foreground mb-3">{location}</p>
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-semibold text-accent">{price}</span>
            <Link to={`/property/${id}`} className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <button
            onClick={() => setShowEnquiry(true)}
            className="w-full mt-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
          >
            Enquire Now
          </button>
        </div>
      </div>
      <EnquiryModal isOpen={showEnquiry} onClose={() => setShowEnquiry(false)} propertyTitle={title} />
    </>
  );
};

export default PropertyCard;
