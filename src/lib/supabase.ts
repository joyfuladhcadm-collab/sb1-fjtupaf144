import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface SiteContent {
  id: string;
  section_key: string;
  content_en: string;
  content_zh: string;
  metadata: Record<string, any>;
  updated_at: string;
  created_at: string;
}

export interface GalleryImage {
  id: string;
  title_en: string;
  title_zh: string;
  image_url: string;
  alt_text_en: string;
  alt_text_zh: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
}
