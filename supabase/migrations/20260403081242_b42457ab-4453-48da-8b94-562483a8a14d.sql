
-- Create properties table
CREATE TABLE public.properties (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  tag TEXT DEFAULT '',
  property_type TEXT NOT NULL DEFAULT 'Residential',
  category TEXT DEFAULT '',
  location TEXT DEFAULT '',
  pricing TEXT DEFAULT '',
  possession TEXT DEFAULT '',
  size TEXT DEFAULT '',
  land_parcel TEXT DEFAULT '',
  highlights TEXT DEFAULT '',
  pricing_details TEXT DEFAULT '',
  location_advantages TEXT DEFAULT '',
  special_features TEXT DEFAULT '',
  photos TEXT[] DEFAULT '{}',
  videos TEXT[] DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Properties are publicly readable" ON public.properties FOR SELECT USING (true);
CREATE POLICY "Authenticated users can insert properties" ON public.properties FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update properties" ON public.properties FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete properties" ON public.properties FOR DELETE TO authenticated USING (true);

-- Create about_content table (single row)
CREATE TABLE public.about_content (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  paragraph_1 TEXT DEFAULT '',
  paragraph_2 TEXT DEFAULT '',
  paragraph_3 TEXT DEFAULT '',
  tagline TEXT DEFAULT '',
  stats JSONB DEFAULT '[{"value":"500+","label":"Clients"},{"value":"800+","label":"Properties Sold"},{"value":"95%","label":"Satisfaction"}]',
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.about_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "About content is publicly readable" ON public.about_content FOR SELECT USING (true);
CREATE POLICY "Authenticated users can update about" ON public.about_content FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert about" ON public.about_content FOR INSERT TO authenticated WITH CHECK (true);

-- Insert default about content
INSERT INTO public.about_content (paragraph_1, paragraph_2, paragraph_3, tagline) VALUES (
  'We are a professional real estate consultancy providing complete property solutions with reliable legal support. Our goal is to make every property transaction safe, transparent, and hassle-free for our clients.',
  'From buying, selling, and investing in residential or commercial properties to handling legal documentation, verification, and agreements — we manage the entire process with expertise and integrity.',
  'We believe that the right property decision starts with the right guidance. With a client-first approach, honest advice, and strong legal knowledge, we help you secure not just a property, but peace of mind.',
  'Your trust is our foundation. Your investment is our responsibility.'
);

-- Create founder_content table (single row)
CREATE TABLE public.founder_content (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT DEFAULT '',
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.founder_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Founder content is publicly readable" ON public.founder_content FOR SELECT USING (true);
CREATE POLICY "Authenticated users can update founder" ON public.founder_content FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert founder" ON public.founder_content FOR INSERT TO authenticated WITH CHECK (true);

INSERT INTO public.founder_content (image_url) VALUES ('');

-- Create enquiries table
CREATE TABLE public.enquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  message TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit enquiries" ON public.enquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated users can view enquiries" ON public.enquiries FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete enquiries" ON public.enquiries FOR DELETE TO authenticated USING (true);

-- Create page_visits table
CREATE TABLE public.page_visits (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  page_name TEXT NOT NULL UNIQUE,
  visit_count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.page_visits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can update visit count" ON public.page_visits FOR UPDATE USING (true);
CREATE POLICY "Authenticated users can view visits" ON public.page_visits FOR SELECT TO authenticated USING (true);
CREATE POLICY "Anyone can insert visits" ON public.page_visits FOR INSERT WITH CHECK (true);

INSERT INTO public.page_visits (page_name, visit_count) VALUES ('Home', 0);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON public.properties FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_about_updated_at BEFORE UPDATE ON public.about_content FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_founder_updated_at BEFORE UPDATE ON public.founder_content FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_page_visits_updated_at BEFORE UPDATE ON public.page_visits FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Create storage bucket for media
INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true);

CREATE POLICY "Media is publicly accessible" ON storage.objects FOR SELECT USING (bucket_id = 'media');
CREATE POLICY "Authenticated users can upload media" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'media');
CREATE POLICY "Authenticated users can update media" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'media');
CREATE POLICY "Authenticated users can delete media" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'media');
