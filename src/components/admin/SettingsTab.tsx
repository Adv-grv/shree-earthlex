import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Upload, X, Save } from "lucide-react";

interface Settings {
  logo_url: string;
  instagram_url: string;
  whatsapp_number: string;
  linkedin_url: string;
  phone: string;
  email: string;
}

const SettingsTab = () => {
  const [settings, setSettings] = useState<Settings>({
    logo_url: "", instagram_url: "", whatsapp_number: "", linkedin_url: "", phone: "", email: "",
  });
  const [uploading, setUploading] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordLoading, setPasswordLoading] = useState(false);

  useEffect(() => {
    supabase.from("site_settings").select("key, value").then(({ data }) => {
      if (data) {
        const s: any = { ...settings };
        data.forEach((row: any) => { if (row.key in s) s[row.key] = row.value || ""; });
        setSettings(s);
      }
    });
  }, []);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    setUploading(true);
    const file = e.target.files[0];
    const path = `logo/${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from("media").upload(path, file);
    if (error) { toast.error(error.message); setUploading(false); return; }
    const { data } = supabase.storage.from("media").getPublicUrl(path);
    setSettings({ ...settings, logo_url: data.publicUrl });
    setUploading(false);
  };

  const handleSave = async () => {
    const entries = Object.entries(settings);
    let hasError = false;
    for (const [key, value] of entries) {
      const { error } = await supabase.from("site_settings").update({ value } as any).eq("key", key);
      if (error) {
        // Row might not exist, try upsert
        const { error: e2 } = await supabase.from("site_settings").upsert({ key, value } as any, { onConflict: "key" });
        if (e2) { toast.error(`Failed to save ${key}`); hasError = true; }
      }
    }
    if (!hasError) toast.success("Settings saved!");
  };

  const updateField = (key: keyof Settings, value: string) => {
    setSettings({ ...settings, [key]: value });
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();

    if (passwordForm.newPassword.length < 8) {
      toast.error("New password must be at least 8 characters long.");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("New password and confirmation do not match.");
      return;
    }

    setPasswordLoading(true);
    const { data: { user }, error: getUserError } = await supabase.auth.getUser();

    if (getUserError || !user?.email) {
      toast.error("You must be signed in to change your password.");
      setPasswordLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: passwordForm.oldPassword,
    });

    if (error) {
      toast.error("Current password is incorrect.");
      setPasswordLoading(false);
      return;
    }

    const { error: updateError } = await supabase.auth.updateUser({ password: passwordForm.newPassword });
    setPasswordLoading(false);

    if (updateError) {
      toast.error(updateError.message);
      return;
    }

    toast.success("Password updated successfully.");
    setPasswordForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 max-w-2xl">
      <h2 className="font-display text-xl font-semibold mb-6">Site Settings</h2>
      <div className="space-y-6">
        {/* Logo */}
        <div>
          <Label className="text-base font-semibold">Site Logo</Label>
          {settings.logo_url && (
            <div className="relative w-32 h-32 mt-2 mb-3 rounded-lg border border-border overflow-hidden bg-background flex items-center justify-center">
              <img src={settings.logo_url} alt="Logo" className="max-w-full max-h-full object-contain" />
              <button onClick={() => updateField("logo_url", "")} className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full w-5 h-5 flex items-center justify-center">
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
          <label className="inline-flex items-center gap-2 px-4 py-2 border border-dashed border-border rounded-lg cursor-pointer hover:border-primary transition-colors">
            <Upload className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{uploading ? "Uploading..." : "Upload Logo"}</span>
            <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} disabled={uploading} />
          </label>
        </div>

        {/* Social Media & Contact */}
        <div className="border-t border-border pt-6">
          <h3 className="font-display text-lg font-semibold mb-4">Social Media & Contact</h3>
          <div className="space-y-4">
            <div>
              <Label>Instagram URL</Label>
              <Input value={settings.instagram_url} onChange={(e) => updateField("instagram_url", e.target.value)} placeholder="https://www.instagram.com/..." />
            </div>
            <div>
              <Label>WhatsApp Number (with country code, no +)</Label>
              <Input value={settings.whatsapp_number} onChange={(e) => updateField("whatsapp_number", e.target.value)} placeholder="919990489499" />
            </div>
            <div>
              <Label>LinkedIn URL</Label>
              <Input value={settings.linkedin_url} onChange={(e) => updateField("linkedin_url", e.target.value)} placeholder="https://www.linkedin.com/in/..." />
            </div>
            <div>
              <Label>Phone Number</Label>
              <Input value={settings.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="+91 99904 89499" />
            </div>
            <div>
              <Label>Email</Label>
              <Input value={settings.email} onChange={(e) => updateField("email", e.target.value)} placeholder="email@example.com" />
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <h3 className="font-display text-lg font-semibold mb-4">Change Password</h3>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
              <Label>Old Password</Label>
              <Input
                type="password"
                value={passwordForm.oldPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                placeholder="Enter current password"
                required
              />
            </div>
            <div>
              <Label>New Password</Label>
              <Input
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                placeholder="Enter new password"
                required
              />
            </div>
            <div>
              <Label>Confirm New Password</Label>
              <Input
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                placeholder="Confirm new password"
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={passwordLoading}>
              {passwordLoading ? "Updating..." : "Change Password"}
            </Button>
          </form>
        </div>

        <Button onClick={handleSave} className="w-full">
          <Save className="w-4 h-4 mr-2" /> Save All Settings
        </Button>
      </div>
    </div>
  );
};

export default SettingsTab;
