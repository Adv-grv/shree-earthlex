import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

interface SiteSettings {
  logo_url: string;
  instagram_url: string;
  whatsapp_number: string;
  linkedin_url: string;
  phone: string;
  email: string;
}

const Footer = () => {
  const [settings, setSettings] = useState<SiteSettings>({
    logo_url: "",
    instagram_url: "https://www.instagram.com/shreearthlex",
    whatsapp_number: "919990489499",
    linkedin_url: "https://www.linkedin.com/in/adv-muskan-sharma-05197a316",
    phone: "+91 99904 89499",
    email: "shreearthlex@gmail.com",
  });

  useEffect(() => {
    supabase.from("site_settings").select("key, value").then(({ data }) => {
      if (data) {
        const s: any = { ...settings };
        data.forEach((row: any) => { if (row.key in s && row.value) s[row.key] = row.value; });
        setSettings(s);
      }
    });
  }, []);

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              {settings.logo_url ? (
                <img src={settings.logo_url} alt="SHREEARTHLEX" className="h-10 w-10 rounded-full object-cover" />
              ) : (
                <div className="w-10 h-10 rounded-full border-2 border-primary-foreground/30 flex items-center justify-center">
                  <span className="font-display text-sm font-bold">SA</span>
                </div>
              )}
              <span className="font-display text-xl font-bold tracking-wide">SHREEARTHLEX</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-sm">
              Professional real estate consultancy providing complete property solutions with reliable legal support. Your trust is our foundation.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "Home", path: "/" },
                { name: "Properties", path: "/properties" },
                { name: "About", path: "/about" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              {settings.phone && (
                <li>
                  <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="hover:text-primary-foreground transition-colors">
                    {settings.phone}
                  </a>
                </li>
              )}
              {settings.email && (
                <li>
                  <a href={`mailto:${settings.email}`} className="hover:text-primary-foreground transition-colors">
                    {settings.email}
                  </a>
                </li>
              )}
              {settings.whatsapp_number && (
                <li>
                  <a href={`https://wa.me/${settings.whatsapp_number}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">
                    WhatsApp
                  </a>
                </li>
              )}
              {settings.instagram_url && (
                <li>
                  <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">
                    Instagram
                  </a>
                </li>
              )}
              {settings.linkedin_url && (
                <li>
                  <a href={settings.linkedin_url} target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">
                    LinkedIn
                  </a>
                </li>
              )}
              <li>308 B, Satya The Hive, Gurugram, Haryana, 122505, India</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-6 py-6 text-center text-sm text-primary-foreground/50">
          © 2026 SHREEARTHLEX. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
