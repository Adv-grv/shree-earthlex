import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import SEOHead from "@/components/SEOHead";
import heroBg from "@/assets/hero-bg.jpg";
import aboutImage from "@/assets/about-image.jpg";
import founderImage from "@/assets/founder.jpg";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const services = [
  { num: "01", title: "Buy a Property", desc: "We help you find your dream home or investment property. From modern apartments to luxury villas, we ensure a seamless buying experience with expert guidance." },
  { num: "02", title: "Sell a Property", desc: "Get the best value with our professional listing services. We provide market analysis, staging advice, and extensive marketing to attract potential buyers quickly." },
  { num: "03", title: "Legal Support", desc: "Complete legal documentation, verification, and agreements handled with expertise. We ensure every transaction is safe, transparent, and hassle-free." },
  { num: "04", title: "Investment Advisory", desc: "Expert advice on residential, commercial, agricultural, and industrial investments. We guide you through market trends and financial planning." },
  { num: "05", title: "Real Estate Consultation", desc: "Need expert advice on buying, selling, or investing? Our experienced consultants provide insights on market trends and legal requirements." },
];

const testimonials = [
  { text: "Buying my first property was overwhelming, but SHREEARTHLEX made it a seamless process. The team was knowledgeable, patient, and always available. They made sure I found the perfect home within my budget. Highly recommend!", name: "Rajesh Kumar", role: "Buyer" },
  { text: "I was worried about legal complexities, but with SHREEARTHLEX's legal support and market insights, everything was handled professionally. The transparency and integrity they showed was remarkable. Fantastic service!", name: "Priya Sharma", role: "Investor" },
  { text: "The expertise and market knowledge were evident from day one. They provided valuable insights on Gurugram real estate trends and guided me through every step. I felt confident making my purchase.", name: "Amit Verma", role: "Buyer" },
];

const faqs = [
  { q: "What types of properties does SHREEARTHLEX deal in?", a: "We deal in residential, commercial, agricultural, and industrial properties across Gurugram and surrounding areas." },
  { q: "Do you provide legal support for property transactions?", a: "Yes, we provide complete legal support including documentation, verification, and agreements for all property transactions." },
  { q: "How can I book a property?", a: "You can contact us via phone, WhatsApp, or visit our office. Our team will guide you through the entire booking process." },
  { q: "Are your property listings RERA approved?", a: "Yes, all our listed properties are RERA approved ensuring complete transparency and legal compliance." },
  { q: "Do you help with home loans?", a: "Yes, we assist our clients with home loan guidance and connect them with trusted banking partners for the best rates." },
];

const Index = () => {
  const [properties, setProperties] = useState<any[]>([]);
  const [founderImg, setFounderImg] = useState(founderImage);
  const [socialLinks, setSocialLinks] = useState({ instagram_url: "https://www.instagram.com/shreearthlex", whatsapp_number: "919990489499" });

  useEffect(() => {
    supabase.from("properties").select("*").eq("is_featured", true).order("sort_order").limit(6).then(({ data }) => {
      if (data) setProperties(data);
    });
    supabase.from("founder_content").select("image_url").limit(1).single().then(({ data }) => {
      if (data?.image_url) setFounderImg(data.image_url);
    });
    supabase.from("site_settings").select("key, value").in("key", ["instagram_url", "whatsapp_number"]).then(({ data }) => {
      if (data) {
        const s: any = { ...socialLinks };
        data.forEach((r: any) => { if (r.value) s[r.key] = r.value; });
        setSocialLinks(s);
      }
    });
  }, []);

  return (
    <div className="min-h-screen">
      <SEOHead
        title="SHREEARTHLEX - Best Real Estate Consultancy in Gurugram | Property Dealer"
        description="SHREEARTHLEX is Gurugram's trusted real estate consultancy. Buy, sell or invest in Residential, Commercial, Agricultural & Industrial properties. 500+ happy clients. Call +91 99904 89499."
        canonical="https://shreearthlex.com/"
      />
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center">
        <img src={heroBg} alt="Luxury properties" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container mx-auto px-6 pt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Find your dream property with SHREEARTHLEX
            </h1>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-lg">
              Professional real estate consultancy providing complete property solutions — Residential, Commercial, Agricultural & Industrial.
            </p>
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-foreground text-primary font-semibold rounded-full hover:opacity-90 transition-opacity"
            >
              Explore Properties <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="hidden lg:flex flex-col items-center text-center">
            <p className="text-primary-foreground/80 mb-8">
              Premium properties in Gurugram's most sought-after locations, designed for modern living.
            </p>
            <div className="bg-primary-foreground/10 backdrop-blur-md rounded-2xl p-6 border border-primary-foreground/20 max-w-sm">
              <div className="flex items-baseline gap-1 mb-2">
                <span className="font-display text-4xl font-bold text-primary-foreground">500+</span>
                <span className="text-primary-foreground/80 text-sm font-medium">Happy Clients</span>
              </div>
              <p className="text-primary-foreground/60 text-sm">
                More than 500 families found their dream homes with SHREEARTHLEX
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-4">
            <span className="section-label">Why us?</span>
          </div>
          <h2 className="section-title text-center mb-8">
            We are Building trust with purpose since day one.
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-12">
            <div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We are a professional real estate consultancy providing complete property solutions with reliable legal support. Our goal is to make every property transaction safe, transparent, and hassle-free for our clients.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                From buying, selling, and investing in residential or commercial properties to handling legal documentation, verification, and agreements — we manage the entire process with expertise and integrity.
              </p>
              <p className="font-display text-lg font-semibold italic text-accent mb-8">
                Your trust is our foundation. Your investment is our responsibility.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-full hover:opacity-90 transition-opacity"
              >
                About Us <ArrowUpRight className="w-4 h-4" />
              </Link>

              {/* Stats */}
              <div className="flex gap-8 mt-10">
                {[
                  { value: "500+", label: "Clients" },
                  { value: "800+", label: "Properties Sold" },
                  { value: "95%", label: "Satisfaction" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="font-display text-3xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div className="flex gap-4 mt-8">
                <a href={socialLinks.instagram_url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href={`https://wa.me/${socialLinks.whatsapp_number}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img src={aboutImage} alt="Our office" loading="lazy" width={1024} height={768} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-4">
            <span className="section-label">Leadership</span>
          </div>
          <h2 className="section-title text-center mb-12">Meet Our Founder</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-xl max-w-sm mx-auto">
              <img src={founderImg} alt="Muskan Sharma - Founder of Shreearthlex" loading="lazy" width={640} height={800} className="w-full object-cover" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold text-foreground mb-1">Muskan Sharma</h3>
              <p className="text-accent font-medium mb-6">Founder & CEO</p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Muskan Sharma, the founder of Shreearthlex, is a visionary entrepreneur with a deep passion for the real estate industry and a strong commitment to helping people find the right property solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                From the very beginning, Muskan Sharma believed that real estate is not just about transactions, but about understanding people's aspirations and guiding them toward the right opportunities.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                What sets Muskan Sharma apart is a strong focus on ethical business practices and personalized service. Every client is treated with the same level of respect, attention, and commitment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Properties */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-4">
            <span className="section-label">Properties</span>
          </div>
          <h2 className="section-title text-center mb-12">Our latest properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((p: any) => (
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
          <div className="text-center mt-10">
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary text-sm font-medium rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              View All Properties <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-4">
            <span className="section-label">Services</span>
          </div>
          <h2 className="section-title text-center mb-12">
            We offer inclusive services of buying, selling and managing properties
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {services.map((s) => (
              <div key={s.num} className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-shadow">
                <span className="text-accent font-display text-2xl font-bold">{s.num}</span>
                <h3 className="font-display text-xl font-semibold text-foreground mt-3 mb-3">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-4">
            <span className="section-label">Testimonials</span>
          </div>
          <h2 className="section-title text-center mb-12">Feedback from our valuable clients</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-card rounded-xl p-6 border border-border">
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div>
                  <p className="font-display font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-4">
            <span className="section-label">FAQ</span>
          </div>
          <h2 className="section-title text-center mb-12">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-card border border-border rounded-xl px-6">
                <AccordionTrigger className="font-display text-base font-medium text-foreground hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container mx-auto px-6 text-center">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Build your dream with SHREEARTHLEX
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Professional guidance, transparent dealings, and complete property solutions — all in one place.
          </p>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-foreground text-primary font-semibold rounded-full hover:opacity-90 transition-opacity"
          >
            Explore Properties <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
