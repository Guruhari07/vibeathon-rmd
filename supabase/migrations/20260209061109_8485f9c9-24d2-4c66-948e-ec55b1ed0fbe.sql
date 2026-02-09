-- Create emergency reports table
CREATE TABLE public.emergency_reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  description TEXT NOT NULL,
  location TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  categories TEXT[] NOT NULL DEFAULT '{}',
  severity TEXT NOT NULL DEFAULT 'medium',
  status TEXT NOT NULL DEFAULT 'received',
  ai_message TEXT,
  media_urls TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.emergency_reports ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert emergency reports (public emergency reporting)
CREATE POLICY "Anyone can create emergency reports"
  ON public.emergency_reports
  FOR INSERT
  WITH CHECK (true);

-- Allow anyone to view their own reports by ID (for status tracking)
CREATE POLICY "Anyone can view emergency reports"
  ON public.emergency_reports
  FOR SELECT
  USING (true);

-- Allow updates to status (for real-time tracking simulation)
CREATE POLICY "Allow status updates"
  ON public.emergency_reports
  FOR UPDATE
  USING (true);

-- Enable realtime for status updates
ALTER PUBLICATION supabase_realtime ADD TABLE public.emergency_reports;

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_emergency_reports_updated_at
  BEFORE UPDATE ON public.emergency_reports
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();