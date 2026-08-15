import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import EnquiryModal from "./EnquiryModal";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [logoUrl, setLogoUrl] = useState("");
  const location = useLocation();

  useEffect(() => {
    supabase.from("site_settings").select("value").eq("key", "logo_url").single().then(({ data }) => {
      if (data?.value) setLogoUrl(data.value);
    });
  }, []);

  const links = [
    { name: "Properties", path: "/properties" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-6 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            {logoUrl ? (
              <img src={logoUrl} alt="SHREEARTHLEX" className="h-10 w-10 rounded-full object-cover" />
            ) : (
              <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center">
                <span className="font-display text-sm font-bold text-primary">SA</span>
              </div>
            )}
            <span className="font-display text-xl font-bold text-foreground tracking-wide">
              SHREEARTHLEX
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.path ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <button
              onClick={() => setShowEnquiry(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-full hover:opacity-90 transition-opacity"
            >
              Enquire Now <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden bg-background border-t border-border px-6 py-4 space-y-3">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block py-2 text-sm font-medium text-muted-foreground hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => { setIsOpen(false); setShowEnquiry(true); }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-full"
            >
              Enquire Now <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </nav>
      <EnquiryModal isOpen={showEnquiry} onClose={() => setShowEnquiry(false)} />
    </>
  );
};

export default Navbar;
