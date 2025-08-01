-- Seed the database with sample data

-- Insert sample products
INSERT INTO products (id, name, description, price, original_price, discount, category, in_stock, rating, reviews) VALUES
('1', 'Wireless Bluetooth Headphones', 'Premium quality wireless headphones with noise cancellation', 199.99, 249.99, 20, 'Electronics', TRUE, 4.5, 128),
('2', 'Smart Fitness Watch', 'Track your fitness goals with this advanced smartwatch', 299.99, NULL, 0, 'Electronics', TRUE, 4.3, 89),
('3', 'Organic Cotton T-Shirt', 'Comfortable and sustainable organic cotton t-shirt', 29.99, 39.99, 25, 'Clothing', TRUE, 4.7, 203),
('4', 'Portable Laptop Stand', 'Ergonomic laptop stand for better posture and productivity', 49.99, NULL, 0, 'Electronics', TRUE, 4.4, 67),
('5', 'Ceramic Coffee Mug Set', 'Beautiful handcrafted ceramic mugs, set of 4', 39.99, NULL, 0, 'Home & Garden', TRUE, 4.6, 145),
('6', 'Yoga Mat Premium', 'Non-slip premium yoga mat for all your workout needs', 79.99, 99.99, 20, 'Sports', TRUE, 4.8, 312),
('7', 'LED Desk Lamp', 'Adjustable LED desk lamp with multiple brightness levels', 89.99, NULL, 0, 'Home & Garden', TRUE, 4.2, 78),
('8', 'Wireless Phone Charger', 'Fast wireless charging pad compatible with all Qi devices', 34.99, NULL, 0, 'Electronics', TRUE, 4.1, 156);

-- Insert sample user
INSERT INTO users (id, first_name, last_name, email, password_hash) VALUES
('user1', 'John', 'Doe', 'john.doe@example.com', '$2b$10$example_hash_here');

-- Insert sample order
INSERT INTO orders (id, user_id, total, status, shipping_first_name, shipping_last_name, shipping_address, shipping_city, shipping_zip_code) VALUES
('order1', 'user1', 229.98, 'delivered', 'John', 'Doe', '123 Main St', 'Anytown', '12345');

-- Insert sample order items
INSERT INTO order_items (id, order_id, product_id, quantity, price) VALUES
('item1', 'order1', '1', 1, 199.99),
('item2', 'order1', '3', 1, 29.99);
