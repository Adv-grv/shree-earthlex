import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Plus, Edit, Trash2, Star, Tag, ArrowUp, ArrowDown, Upload, X } from "lucide-react";

interface Property {
  id: string;
  title: string;
  tag: string;
  property_type: string;
  category: string;
  location: string;
  pricing: string;
  possession: string;
  size: string;
  land_parcel: string;
  highlights: string;
  pricing_details: string;
  location_advantages: string;
  special_features: string;
  photos: string[];
  videos: string[];
  sort_order: number;
  is_featured: boolean;
}

const emptyProperty: Omit<Property, "id"> = {
  title: "", tag: "", property_type: "Residential", category: "", location: "",
  pricing: "", possession: "", size: "", land_parcel: "", highlights: "",
  pricing_details: "", location_advantages: "", special_features: "",
  photos: [], videos: [], sort_order: 0, is_featured: false,
};

const PropertiesTab = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [editing, setEditing] = useState<Property | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [uploading, setUploading] = useState(false);

  const fetchProperties = async () => {
    const { data } = await supabase.from("properties").select("*").order("sort_order");
    if (data) setProperties(data as Property[]);
  };

  useEffect(() => { fetchProperties(); }, []);

  const handleSave = async () => {
    if (!editing) return;
    const { id, ...rest } = editing;
    if (isNew) {
      const { error } = await supabase.from("properties").insert(rest as any);
      if (error) { toast.error(error.message); return; }
      toast.success("Property added");
    } else {
      const { error } = await supabase.from("properties").update(rest as any).eq("id", id);
      if (error) { toast.error(error.message); return; }
      toast.success("Property updated");
    }
    setEditing(null);
    setIsNew(false);
    fetchProperties();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this property?")) return;
    await supabase.from("properties").delete().eq("id", id);
    toast.success("Property deleted");
    fetchProperties();
  };

  const toggleFeatured = async (p: Property) => {
    await supabase.from("properties").update({ is_featured: !p.is_featured } as any).eq("id", p.id);
    fetchProperties();
  };

  const moveProperty = async (p: Property, direction: "up" | "down") => {
    const idx = properties.findIndex((x) => x.id === p.id);
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= properties.length) return;
    const other = properties[swapIdx];
    await supabase.from("properties").update({ sort_order: other.sort_order } as any).eq("id", p.id);
    await supabase.from("properties").update({ sort_order: p.sort_order } as any).eq("id", other.id);
    fetchProperties();
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !editing) return;
    setUploading(true);
    const newPhotos = [...editing.photos];
    for (const file of Array.from(e.target.files)) {
      const path = `properties/${Date.now()}-${file.name}`;
      const { error } = await supabase.storage.from("media").upload(path, file);
      if (!error) {
        const { data } = supabase.storage.from("media").getPublicUrl(path);
        newPhotos.push(data.publicUrl);
      }
    }
    setEditing({ ...editing, photos: newPhotos });
    setUploading(false);
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !editing) return;
    setUploading(true);
    const newVideos = [...editing.videos];
    for (const file of Array.from(e.target.files)) {
      const path = `properties/${Date.now()}-${file.name}`;
      const { error } = await supabase.storage.from("media").upload(path, file);
      if (!error) {
        const { data } = supabase.storage.from("media").getPublicUrl(path);
        newVideos.push(data.publicUrl);
      }
    }
    setEditing({ ...editing, videos: newVideos });
    setUploading(false);
  };

  const removePhoto = (idx: number) => {
    if (!editing) return;
    setEditing({ ...editing, photos: editing.photos.filter((_, i) => i !== idx) });
  };

  const removeVideo = (idx: number) => {
    if (!editing) return;
    setEditing({ ...editing, videos: editing.videos.filter((_, i) => i !== idx) });
  };

  if (editing) {
    return (
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="font-display text-xl font-semibold mb-6">{isNew ? "Add" : "Edit"} Property</h2>
        <div className="space-y-4">
          <div>
            <Label>Title</Label>
            <Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
          </div>
          <div>
            <Label>Tag</Label>
            <Input value={editing.tag} onChange={(e) => setEditing({ ...editing, tag: e.target.value })} />
          </div>
          <div>
            <Label>Property Type</Label>
            <select
              value={editing.property_type}
              onChange={(e) => setEditing({ ...editing, property_type: e.target.value })}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option>Residential</option>
              <option>Commercial</option>
              <option>Agricultural</option>
              <option>Industrial</option>
            </select>
          </div>
          <div>
            <Label>Category / Description</Label>
            <Input value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} />
          </div>
          <div>
            <Label>Location</Label>
            <Input value={editing.location} onChange={(e) => setEditing({ ...editing, location: e.target.value })} />
          </div>
          <div>
            <Label>Pricing</Label>
            <Input value={editing.pricing} onChange={(e) => setEditing({ ...editing, pricing: e.target.value })} />
          </div>
          <div>
            <Label>Possession</Label>
            <Input value={editing.possession} onChange={(e) => setEditing({ ...editing, possession: e.target.value })} />
          </div>
          <div>
            <Label>Size</Label>
            <Input value={editing.size} onChange={(e) => setEditing({ ...editing, size: e.target.value })} />
          </div>
          <div>
            <Label>Land Parcel</Label>
            <Input value={editing.land_parcel} onChange={(e) => setEditing({ ...editing, land_parcel: e.target.value })} />
          </div>
          <div>
            <Label>Highlights (one per line)</Label>
            <Textarea value={editing.highlights} onChange={(e) => setEditing({ ...editing, highlights: e.target.value })} rows={4} />
          </div>
          <div>
            <Label>Pricing Details (format: Label: Value, one per line)</Label>
            <Textarea value={editing.pricing_details} onChange={(e) => setEditing({ ...editing, pricing_details: e.target.value })} rows={3} />
          </div>
          <div>
            <Label>Location Advantages (one per line)</Label>
            <Textarea value={editing.location_advantages} onChange={(e) => setEditing({ ...editing, location_advantages: e.target.value })} rows={3} />
          </div>
          <div>
            <Label>Special Features (one per line)</Label>
            <Textarea value={editing.special_features} onChange={(e) => setEditing({ ...editing, special_features: e.target.value })} rows={3} />
          </div>

          {/* Photos */}
          <div>
            <Label className="flex items-center gap-2 mb-2">📷 Photos</Label>
            <div className="flex flex-wrap gap-3 mb-3">
              {editing.photos.map((url, i) => (
                <div key={i} className="relative w-24 h-24 rounded-lg overflow-hidden border border-border">
                  <img src={url} alt="" className="w-full h-full object-cover" />
                  <button onClick={() => removePhoto(i)} className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full w-5 h-5 flex items-center justify-center">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              <label className="w-24 h-24 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors">
                <Upload className="w-5 h-5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground mt-1">Add Photo</span>
                <input type="file" accept="image/*" multiple className="hidden" onChange={handlePhotoUpload} />
              </label>
            </div>
          </div>

          {/* Videos */}
          <div>
            <Label className="flex items-center gap-2 mb-2">🎬 Videos</Label>
            <div className="flex flex-wrap gap-3 mb-3">
              {editing.videos.map((url, i) => (
                <div key={i} className="relative flex items-center gap-2 bg-muted rounded-lg px-3 py-2">
                  <span className="text-xs truncate max-w-[150px]">{url.split("/").pop()}</span>
                  <button onClick={() => removeVideo(i)} className="text-destructive"><X className="w-3 h-3" /></button>
                </div>
              ))}
              <label className="w-40 h-20 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors">
                <Upload className="w-5 h-5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground mt-1">Add Video</span>
                <input type="file" accept="video/*" multiple className="hidden" onChange={handleVideoUpload} />
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={handleSave} disabled={uploading}>
              {isNew ? "Add" : "Update"} Property
            </Button>
            <Button variant="outline" onClick={() => { setEditing(null); setIsNew(false); }}>Cancel</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-bold">Properties</h2>
        <Button onClick={() => { setEditing({ id: "", ...emptyProperty, sort_order: properties.length }); setIsNew(true); }}>
          <Plus className="w-4 h-4 mr-2" /> Add Property
        </Button>
      </div>

      <div className="space-y-4">
        {properties.map((p, idx) => (
          <div key={p.id} className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary shrink-0">
                {idx + 1}
              </div>
              <div className="flex flex-col gap-1">
                <button onClick={() => moveProperty(p, "up")} className="text-muted-foreground hover:text-foreground"><ArrowUp className="w-3 h-3" /></button>
                <button onClick={() => moveProperty(p, "down")} className="text-muted-foreground hover:text-foreground"><ArrowDown className="w-3 h-3" /></button>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                  {p.is_featured && <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">Featured</span>}
                </div>
                <p className="text-sm text-muted-foreground">{p.pricing} · {p.category}</p>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={() => toggleFeatured(p)} className="text-primary hover:opacity-70"><Star className="w-5 h-5" fill={p.is_featured ? "currentColor" : "none"} /></button>
              <button className="text-muted-foreground hover:text-foreground"><Tag className="w-5 h-5" /></button>
              <button onClick={() => { setEditing(p); setIsNew(false); }} className="text-muted-foreground hover:text-foreground"><Edit className="w-5 h-5" /></button>
              <button onClick={() => handleDelete(p.id)} className="text-destructive hover:opacity-70"><Trash2 className="w-5 h-5" /></button>
            </div>
          </div>
        ))}
        {properties.length === 0 && <p className="text-center text-muted-foreground py-10">No properties yet. Add your first one!</p>}
      </div>
    </div>
  );
};

export default PropertiesTab;
