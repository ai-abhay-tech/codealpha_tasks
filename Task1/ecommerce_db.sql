CREATE DATABASE ecommerce_db;

USE ecommerce_db;

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role ENUM('admin','user') DEFAULT 'user'
);

CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    description TEXT,
    price DECIMAL(10,2),
    image VARCHAR(255)
);

CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    total DECIMAL(10,2),
    status VARCHAR(50) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
USE ecommerce_db;

INSERT INTO products(name, description, price, image)
VALUES
(
'Laptop',
'Gaming Laptop',
75000,
'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'
),
(
'Phone',
'Android Smartphone',
25000,
'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'
);
USE ecommerce_db;

INSERT INTO products(name, description, price, image)
VALUES

('Gaming Mouse',
'RGB Wireless Gaming Mouse',
1999,
'https://images.unsplash.com/photo-1527814050087-3793815479db'),

('Headphones',
'Noise Cancelling Headphones',
4999,
'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'),

('Smart Watch',
'Fitness Smart Watch',
3499,
'https://images.unsplash.com/photo-1546868871-7041f2a55e12'),

('Camera',
'DSLR Professional Camera',
55000,
'https://images.unsplash.com/photo-1516035069371-29a1b244cc32'),

('Shoes',
'Running Sports Shoes',
2999,
'https://images.unsplash.com/photo-1542291026-7eec264c27ff'),

('Keyboard',
'Mechanical RGB Keyboard',
3999,
'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae');