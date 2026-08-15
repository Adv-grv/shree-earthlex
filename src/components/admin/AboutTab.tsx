import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

interface Stat { value: string; label: string; }

const AboutTab = () => {
  const [paragraph1, setParagraph1] = useState("");
  const [paragraph2, setParagraph2] = useState("");
  const [paragraph3, setParagraph3] = useState("");
  const [tagline, setTagline] = useState("");
  const [stats, setStats] = useState<Stat[]>([{ value: "", label: "" }, { value: "", label: "" }, { value: "", label: "" }]);
  const [id, setId] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.from("about_content").select("*").limit(1).single().then(({ data }) => {
      if (data) {
        setId(data.id);
        setParagraph1(data.paragraph_1 || "");
        setParagraph2(data.paragraph_2 || "");
        setParagraph3(data.paragraph_3 || "");
        setTagline(data.tagline || "");
        if (data.stats && Array.isArray(data.stats)) setStats(data.stats as unknown as Stat[]);
      }
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    const { error } = await supabase.from("about_content").update({
      paragraph_1: paragraph1,
      paragraph_2: paragraph2,
      paragraph_3: paragraph3,
      tagline,
      stats: stats as any,
    } as any).eq("id", id);
    if (error) toast.error(error.message);
    else toast.success("About section saved");
    setSaving(false);
  };

  const updateStat = (idx: number, field: keyof Stat, value: string) => {
    const updated = [...stats];
    updated[idx] = { ...updated[idx], [field]: value };
    setStats(updated);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="font-display text-xl font-semibold mb-6">Edit About Us</h2>
      <div className="space-y-5">
        <div>
          <Label>Paragraph 1</Label>
          <Textarea value={paragraph1} onChange={(e) => setParagraph1(e.target.value)} rows={4} />
        </div>
        <div>
          <Label>Paragraph 2</Label>
          <Textarea value={paragraph2} onChange={(e) => setParagraph2(e.target.value)} rows={4} />
        </div>
        <div>
          <Label>Paragraph 3</Label>
          <Textarea value={paragraph3} onChange={(e) => setParagraph3(e.target.value)} rows={4} />
        </div>
        <div>
          <Label>Tagline</Label>
          <Input value={tagline} onChange={(e) => setTagline(e.target.value)} />
        </div>
        <div>
          <Label>Stats</Label>
          <div className="space-y-3 mt-2">
            {stats.map((stat, i) => (
              <div key={i} className="flex gap-3">
                <Input placeholder="Value (e.g. 500+)" value={stat.value} onChange={(e) => updateStat(i, "value", e.target.value)} />
                <Input placeholder="Label (e.g. Clients)" value={stat.label} onChange={(e) => updateStat(i, "label", e.target.value)} />
              </div>
            ))}
          </div>
        </div>
        <Button onClick={handleSave} disabled={saving}>Save About Section</Button>
      </div>
    </div>
  );
};

export default AboutTab;
