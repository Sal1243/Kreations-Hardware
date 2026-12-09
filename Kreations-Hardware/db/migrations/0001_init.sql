-- Kreations Hardware digital showroom schema. No cart, checkout, payment or retail-order tables.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS brands (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  logo_url TEXT NOT NULL DEFAULT '',
  website_url TEXT NOT NULL DEFAULT '',
  published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category_id TEXT NOT NULL REFERENCES categories(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  brand_id TEXT REFERENCES brands(id) ON UPDATE CASCADE ON DELETE SET NULL,
  summary TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  images JSONB NOT NULL DEFAULT '[]'::jsonb,
  specifications JSONB NOT NULL DEFAULT '[]'::jsonb,
  published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS products_category_idx ON products(category_id);
CREATE INDEX IF NOT EXISTS products_brand_idx ON products(brand_id);
CREATE INDEX IF NOT EXISTS products_published_idx ON products(published);

CREATE TABLE IF NOT EXISTS catalogues (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  brand_id TEXT REFERENCES brands(id) ON UPDATE CASCADE ON DELETE SET NULL,
  description TEXT NOT NULL DEFAULT '',
  revision TEXT NOT NULL DEFAULT '',
  pdf_url TEXT NOT NULL,
  cover_url TEXT NOT NULL DEFAULT '',
  qr_destination_url TEXT NOT NULL DEFAULT '',
  category_id TEXT REFERENCES categories(id) ON UPDATE CASCADE ON DELETE SET NULL,
  published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE catalogues ADD COLUMN IF NOT EXISTS qr_destination_url TEXT NOT NULL DEFAULT '';
CREATE INDEX IF NOT EXISTS catalogues_brand_idx ON catalogues(brand_id);

CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('product','wholesale','quote','contact')),
  customer_name TEXT NOT NULL,
  company_name TEXT,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  product_interest TEXT,
  quantity TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','in-progress','responded','closed')),
  source TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON enquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS enquiries_status_idx ON enquiries(status);

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed only categories explicitly named in the supplied business brief. No products or manufacturers are fabricated.
INSERT INTO categories (id,name,slug,description,image_url,sort_order,published) VALUES
('architectural-hardware','Architectural hardware','architectural-hardware','A considered portfolio of hardware for architectural applications. Ask us for the current range and technical details.','/images/showroom-hero.jpg',1,TRUE),
('furniture-fittings','Furniture fittings','furniture-fittings','Explore furniture-fitting requirements with our wholesale team. Product options and specifications are confirmed on enquiry.','/images/architectural-interior.jpg',2,TRUE),
('furniture-accessories','Furniture accessories','furniture-accessories','A product family for furniture accessories. Contact us to discuss current manufacturer catalogues and availability.','/images/material-study.jpg',3,TRUE),
('door-hardware','Door hardware','door-hardware','Discover door-hardware requirements for your project. Specific models and technical details are shared after confirmation.','/images/showroom-hero.jpg',4,TRUE),
('smart-locks','Smart locks','smart-locks','Discuss smart-lock options with our team. Compatibility, features and documentation are confirmed against the selected model.','/images/architectural-interior.jpg',5,TRUE),
('glass-fittings','Glass fittings','glass-fittings','A category overview for glass fittings. Request the verified product range and technical resources for your application.','/images/material-study.jpg',6,TRUE)
ON CONFLICT (id) DO NOTHING;
