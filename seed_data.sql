-- Categories
INSERT INTO categories (id, name, description) VALUES 
('cat-1', 'Fresh Produce', 'Fresh fruits and vegetables'),
('cat-2', 'Meat & Seafood', 'Fresh meats and seafood'),
('cat-3', 'Dairy & Eggs', 'Dairy products and fresh eggs'),
('cat-4', 'Pantry Staples', 'Essential cooking ingredients');

-- Vendors
INSERT INTO vendors (id, name, description, rating, is_active) VALUES 
('vendor-1', 'Farm Fresh Foods', 'Premium organic produce supplier', 4.5, true),
('vendor-2', 'Ocean Harvest', 'Sustainable seafood and meats', 4.7, true),
('vendor-3', 'Dairy Direct', 'Local dairy products', 4.3, true),
('vendor-4', 'Pantry Plus', 'Bulk cooking essentials', 4.2, true);

-- Products
INSERT INTO products (id, name, description, price, unit, category_id, vendor_id, rating, is_available, is_fresh, is_premium, stock) VALUES 
('prod-1', 'Organic Tomatoes', 'Fresh organic vine tomatoes', 3.99, 'lb', 'cat-1', 'vendor-1', 4.5, true, true, true, 100),
('prod-2', 'Atlantic Salmon', 'Fresh wild-caught salmon fillets', 18.99, 'lb', 'cat-2', 'vendor-2', 4.8, true, true, true, 50),
('prod-3', 'Free Range Eggs', 'Farm fresh free range eggs', 5.99, 'dozen', 'cat-3', 'vendor-3', 4.6, true, true, false, 200),
('prod-4', 'Premium Olive Oil', 'Extra virgin olive oil', 12.99, 'bottle', 'cat-4', 'vendor-4', 4.4, true, false, true, 75),
('prod-5', 'Organic Spinach', 'Fresh baby spinach leaves', 2.99, 'bag', 'cat-1', 'vendor-1', 4.3, true, true, false, 150),
('prod-6', 'Grass-Fed Beef', 'Premium grass-fed ground beef', 8.99, 'lb', 'cat-2', 'vendor-2', 4.7, true, true, true, 80);
