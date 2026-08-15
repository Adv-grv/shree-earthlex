import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    detail: "+91 99904 89499",
    href: "tel:+919990489499",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    detail: "Message us directly",
    href: "https://wa.me/919990489499?text=Hi,%20I%20am%20interested%20in%20your%20real%20estate%20services",
  },
  {
    icon: Mail,
    title: "Email",
    detail: "shreearthlex@gmail.com",
    href: "mailto:shreearthlex@gmail.com",
  },
  {
    icon: MapPin,
    title: "Office",
    detail: "308 B, Satya The Hive, Gurugram, Haryana, 122505",
    href: undefined,
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="Contact SHREEARTHLEX - Real Estate Consultancy Gurugram | +91 99904 89499"
        description="Contact SHREEARTHLEX for property buying, selling & investment in Gurugram. Office: 308 B, Satya The Hive, Gurugram. Call +91 99904 89499."
        canonical="https://shreearthlex.com/contact"
      />
      <Navbar />

      <section className="pt-28 pb-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-4">
            <span className="section-label">GET IN TOUCH</span>
          </div>
          <h1 className="section-title text-center mb-12">Contact Us</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {contactCards.map((card) => {
              const content = (
                <div className="bg-card border border-border rounded-xl p-8 text-center hover:shadow-lg transition-shadow h-full flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-primary-light flex items-center justify-center mb-4">
                    <card.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">{card.title}</h3>
                  <p className="text-sm text-muted-foreground">{card.detail}</p>
                </div>
              );

              if (card.href) {
                return (
                  <a key={card.title} href={card.href} target={card.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {content}
                  </a>
                );
              }
              return <div key={card.title}>{content}</div>;
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
