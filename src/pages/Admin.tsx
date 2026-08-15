import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { LogOut, FileText, Edit, User, Mail, BarChart3, Settings } from "lucide-react";
import PropertiesTab from "@/components/admin/PropertiesTab";
import AboutTab from "@/components/admin/AboutTab";
import FounderTab from "@/components/admin/FounderTab";
import EnquiriesTab from "@/components/admin/EnquiriesTab";
import AnalyticsTab from "@/components/admin/AnalyticsTab";
import SettingsTab from "@/components/admin/SettingsTab";

const tabs = [
  { id: "properties", label: "Properties", icon: FileText },
  { id: "about", label: "About Us", icon: Edit },
  { id: "founder", label: "Founder", icon: User },
  { id: "enquiries", label: "Enquiries", icon: Mail },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

const Admin = () => {
  const [activeTab, setActiveTab] = useState("properties");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) navigate("/admin/login");
      else setLoading(false);
    });
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-primary-foreground/30 flex items-center justify-center">
            <span className="font-display text-sm font-bold">SA</span>
          </div>
          <span className="font-display text-xl font-bold">Admin Panel</span>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </header>

      {/* Tabs */}
      <div className="border-b border-border bg-background overflow-x-auto">
        <div className="flex px-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-primary text-primary bg-primary/5"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 max-w-5xl mx-auto">
        {activeTab === "properties" && <PropertiesTab />}
        {activeTab === "about" && <AboutTab />}
        {activeTab === "founder" && <FounderTab />}
        {activeTab === "enquiries" && <EnquiriesTab />}
        {activeTab === "analytics" && <AnalyticsTab />}
        {activeTab === "settings" && <SettingsTab />}
      </div>
    </div>
  );
};

export default Admin;
