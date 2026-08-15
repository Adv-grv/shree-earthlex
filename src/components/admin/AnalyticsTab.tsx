import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

interface PageVisit {
  id: string;
  page_name: string;
  visit_count: number;
}

const AnalyticsTab = () => {
  const [visits, setVisits] = useState<PageVisit[]>([]);

  const fetchVisits = async () => {
    const { data } = await supabase.from("page_visits").select("*").order("page_name");
    if (data) setVisits(data as PageVisit[]);
  };

  useEffect(() => { fetchVisits(); }, []);

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="font-display text-xl font-semibold mb-6">Page Visit Analytics</h2>
      <div className="space-y-3">
        {visits.map((v) => (
          <div key={v.id} className="flex items-center justify-between bg-muted/50 rounded-lg px-4 py-3">
            <span className="font-medium">{v.page_name}</span>
            <span className="text-primary font-semibold">{v.visit_count} visits</span>
          </div>
        ))}
        {visits.length === 0 && <p className="text-center text-muted-foreground py-10">No analytics data yet.</p>}
      </div>
      <button onClick={fetchVisits} className="text-sm text-primary hover:underline mt-4">Refresh</button>
    </div>
  );
};

export default AnalyticsTab;
