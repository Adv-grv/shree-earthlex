import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
}

const EnquiriesTab = () => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);

  const fetchEnquiries = async () => {
    const { data } = await supabase.from("enquiries").select("*").order("created_at", { ascending: false });
    if (data) setEnquiries(data as Enquiry[]);
  };

  useEffect(() => { fetchEnquiries(); }, []);

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-xl font-semibold">Enquiries</h2>
        <button onClick={fetchEnquiries} className="text-sm text-primary hover:underline">Refresh</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Name</th>
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Email</th>
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Phone</th>
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Message</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map((e) => (
              <tr key={e.id} className="border-b border-border last:border-0">
                <td className="py-3 px-2">{e.name}</td>
                <td className="py-3 px-2">{e.email}</td>
                <td className="py-3 px-2">{e.phone || "-"}</td>
                <td className="py-3 px-2 max-w-[200px] truncate">{e.message || "-"}</td>
              </tr>
            ))}
            {enquiries.length === 0 && (
              <tr><td colSpan={4} className="text-center py-10 text-muted-foreground">No enquiries yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EnquiriesTab;
