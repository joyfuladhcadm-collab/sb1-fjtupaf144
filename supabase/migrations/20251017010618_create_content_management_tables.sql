/*
  # Content Management System for Joyful ADHC Website

  1. New Tables
    - `site_content`
      - `id` (uuid, primary key)
      - `section_key` (text, unique) - Identifier for content section (e.g., 'hero', 'about_us')
      - `content_en` (text) - English content
      - `content_zh` (text) - Chinese content
      - `metadata` (jsonb) - Additional data like images, links, etc.
      - `updated_at` (timestamp)
      - `created_at` (timestamp)
    
    - `gallery_images`
      - `id` (uuid, primary key)
      - `title_en` (text) - English title
      - `title_zh` (text) - Chinese title
      - `image_url` (text) - Image URL
      - `alt_text_en` (text) - English alt text
      - `alt_text_zh` (text) - Chinese alt text
      - `display_order` (integer) - Order for display
      - `is_active` (boolean) - Show/hide image
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access
    - Add policies for authenticated admin updates
*/

-- Create site_content table
CREATE TABLE IF NOT EXISTS site_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section_key text UNIQUE NOT NULL,
  content_en text DEFAULT '',
  content_zh text DEFAULT '',
  metadata jsonb DEFAULT '{}'::jsonb,
  updated_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create gallery_images table
CREATE TABLE IF NOT EXISTS gallery_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en text DEFAULT '',
  title_zh text DEFAULT '',
  image_url text NOT NULL,
  alt_text_en text DEFAULT '',
  alt_text_zh text DEFAULT '',
  display_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Anyone can view site content"
  ON site_content FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view active gallery images"
  ON gallery_images FOR SELECT
  USING (is_active = true);

-- Admin update policies (authenticated users can update)
CREATE POLICY "Authenticated users can update site content"
  ON site_content FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert site content"
  ON site_content FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage gallery images"
  ON gallery_images FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for site_content
CREATE TRIGGER update_site_content_updated_at
  BEFORE UPDATE ON site_content
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert initial content
INSERT INTO site_content (section_key, content_en, content_zh, metadata) VALUES
(
  'about_us',
  'Established in 2001, Joyful Adult Day Health Care (ADHC) has been dedicated to providing compassionate and comprehensive care to over 1,000 local seniors and adults with disabilities. Our bilingual staff speaks English, Mandarin, Cantonese, Korean, and Spanish, ensuring effective communication with our diverse community. Conveniently located in the heart of a bustling commercial and medical district, we are close to major supermarkets and essential services.',
  '佳福成人日间保健中心成立于2001年，致力于为逾千名本地长者及残障人士提供富有同情心和全面的护理服务。 我们的双语员工精通英语、普通话、广东话、韩语和西班牙语，确保与多元社区的有效沟通。 我们位于繁华的商业和医疗区中心，靠近主要超市和生活所需的服务设施。',
  '{}'::jsonb
),
(
  'cbas_info',
  'CBAS is a community-based day health program that provides services to older adults and adults with chronic medical, cognitive, or behavioral health conditions and/or disabilities that make them at risk of needing institutional care. CBAS replaced Adult Day Health Care (ADHC) services as a Medi-Cal benefit on March 1, 2012.',
  '社区基础成人服务（CBAS）是一项社区基础的日间健康计划，为年长成人和患有慢性医疗、认知或行为健康状况和/或残疾的成人提供服务，这些情况使他们有可能需要机构护理。 CBAS于2012年3月1日取代了成人日间保健服务（ADHC）作为Medi-Cal福利。',
  '{"link": "https://www.aging.ca.gov/Programs_and_Services/Community-Based_Adult_Services/"}'::jsonb
),
(
  'contact_info',
  '18951 Colima Rd, Rowland Heights, CA 91748',
  '加利福尼亚州罗兰岗市 Colima Rd 18951号，邮政编码91748',
  '{"phone": "626-333-2222", "hours_en": "Monday–Friday, 8:00 AM – 3:30 PM", "hours_zh": "周一至周五，早上8:00至下午3:30"}'::jsonb
),
(
  'cta',
  'Become a part of the Joyful ADHC family! We are always happy to welcome new participants and provide them with the care and attention they deserve. Contact us to learn more about our services and how we can support your loved ones.',
  '成为佳福成人日间保健中心的一员！我们非常乐意欢迎新参与者，并为他们提供应有的关爱与关注。联系我们，了解更多关于我们服务的信息，看看我们如何支持您的亲人。',
  '{}'::jsonb
)
ON CONFLICT (section_key) DO NOTHING;