import { useState } from "react";
import { X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyTitle?: string;
}

const EnquiryModal = ({ isOpen, onClose, propertyTitle }: EnquiryModalProps) => {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", property: propertyTitle || "" });
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName.trim() || !form.email.trim()) {
      toast.error("Please fill in required fields");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("enquiries").insert({
      name: `${form.firstName} ${form.lastName}`.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      message: form.property ? `Property Enquiry: ${form.property}` : null,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Failed to submit. Please try again.");
      return;
    }
    toast.success("Enquiry submitted successfully!");
    setForm({ firstName: "", lastName: "", email: "", phone: "", property: propertyTitle || "" });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card rounded-2xl p-6 w-full max-w-lg shadow-2xl animate-fade-in-up">
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center hover:opacity-80">
          <X className="w-4 h-4" />
        </button>
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">Enquire Now</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              placeholder="First Name:"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              required
              maxLength={100}
            />
            <input
              placeholder="Last Name:"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              maxLength={100}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input
              placeholder="Email:"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              required
              maxLength={255}
            />
            <input
              placeholder="Phone:"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              maxLength={20}
            />
          </div>
          <select
            value={form.property}
            onChange={(e) => setForm({ ...form, property: e.target.value })}
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="">Select Property (Optional)</option>
            {propertyTitle && <option value={propertyTitle}>{propertyTitle}</option>}
          </select>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EnquiryModal;
