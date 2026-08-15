import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Upload } from "lucide-react";

const FounderTab = () => {
  const [imageUrl, setImageUrl] = useState("");
  const [id, setId] = useState("");
  const [uploading, setUploading] = useState(false);

  const fetchFounder = async () => {
    const { data } = await supabase.from("founder_content").select("*").limit(1).single();
    if (data) {
      setId(data.id);
      setImageUrl(data.image_url || "");
    } else {
      // Create row if none exists
      const { data: newRow } = await supabase.from("founder_content").insert({ image_url: "" } as any).select().single();
      if (newRow) setId(newRow.id);
    }
  };

  useEffect(() => { fetchFounder(); }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    setUploading(true);
    const file = e.target.files[0];
    const path = `founder/${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from("media").upload(path, file);
    if (error) {
      toast.error(error.message);
      setUploading(false);
      return;
    }
    const { data } = supabase.storage.from("media").getPublicUrl(path);
    const url = data.publicUrl;
    setImageUrl(url);

    if (id) {
      const { error: updateError } = await supabase.from("founder_content").update({ image_url: url } as any).eq("id", id);
      if (updateError) {
        toast.error("Failed to save: " + updateError.message);
      } else {
        toast.success("Founder image updated");
      }
    }
    setUploading(false);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="font-display text-xl font-semibold mb-6">Founder Image</h2>
      {imageUrl && (
        <div className="max-w-xs mx-auto mb-6 rounded-xl overflow-hidden shadow-md">
          <img src={imageUrl} alt="Founder" className="w-full object-cover" />
        </div>
      )}
      <div className="text-center">
        <label>
          <Button disabled={uploading} asChild>
            <span className="cursor-pointer">
              <Upload className="w-4 h-4 mr-2" />
              {uploading ? "Uploading..." : "Upload Founder Image"}
            </span>
          </Button>
          <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
        </label>
        <p className="text-sm text-muted-foreground mt-3">This image will be shown on the Founder section of the website.</p>
      </div>
    </div>
  );
};

export default FounderTab;
