import { Link } from "react-router-dom";
import { ArrowUpRight, Home, Building2, Wheat, Factory, MapPin, Scale } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import aboutImage from "@/assets/about-image.jpg";

const categories = [
  { icon: Home, label: "Residential" },
  { icon: Building2, label: "Commercial" },
  { icon: Wheat, label: "Agricultural" },
  { icon: Factory, label: "Industrial" },
];

const investments = [
  { icon: Home, title: "Residential Projects", desc: "Premium floors, apartments, and villas in prime Gurugram locations with high appreciation potential." },
  { icon: Building2, title: "Commercial Spaces", desc: "Office spaces, retail shops, and SCO plots in high-footfall areas with excellent rental yields." },
  { icon: Wheat, title: "Agricultural Land", desc: "Farmhouses and agricultural plots on outskirts with long-term growth and lifestyle value." },
  { icon: Factory, title: "Industrial Plots", desc: "Warehouse and industrial plots near major expressways with strong infrastructure connectivity." },
  { icon: MapPin, title: "Land Parcels", desc: "Strategic land investments in upcoming sectors with future development plans and high ROI." },
  { icon: Scale, title: "Legal Consultancy", desc: "End-to-end legal support for property verification, documentation, and safe transactions." },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="About SHREEARTHLEX - Trusted Real Estate Consultancy Gurugram"
        description="Learn about SHREEARTHLEX, Gurugram's trusted real estate consultancy founded by Muskan Sharma. Residential, commercial, agricultural & industrial property solutions."
        canonical="https://shreearthlex.com/about"
      />
      <Navbar />

      <section className="pt-28 pb-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-4">
            <span className="section-label">ABOUT US</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-center text-foreground mb-10">SHREEARTHLEX</h1>

          <div className="max-w-3xl mx-auto mb-12">
            <div className="rounded-2xl overflow-hidden shadow-xl mb-10">
              <img src={aboutImage} alt="Our office" loading="lazy" width={1024} height={768} className="w-full object-cover" />
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>We are a professional real estate consultancy providing complete property solutions with reliable legal support. Our goal is to make every property transaction safe, transparent, and hassle-free for our clients.</p>
              <p>From buying, selling, and investing in residential or commercial properties to handling legal documentation, verification, and agreements — we manage the entire process with expertise and integrity.</p>
              <p>We believe that the right property decision starts with the right guidance. With a client-first approach, honest advice, and strong legal knowledge, we help you secure not just a property, but peace of mind.</p>
              <p className="font-display text-lg font-semibold italic text-accent">
                Your trust is our foundation. Your investment is our responsibility.
              </p>
            </div>
          </div>

          {/* Categories */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-20">
            {categories.map((cat) => (
              <div key={cat.label} className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-md transition-shadow">
                <cat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <span className="font-display font-semibold text-foreground">{cat.label}</span>
              </div>
            ))}
          </div>

          {/* Investment Opportunities */}
          <h2 className="section-title text-center mb-12">Investment Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {investments.map((inv) => (
              <div key={inv.title} className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                <inv.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{inv.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{inv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
