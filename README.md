# GearUp - Online Tech Store

A full-stack e-commerce application built with Django (Backend) and Vite + Tailwind CSS (Frontend).

## Project Structure

```
gear up/
├── backend/                 # Django Backend
│   ├── accounts/           # Customer management
│   ├── products/           # Product catalog
│   ├── cart/               # Shopping cart
│   ├── orders/             # Order management
│   ├── core/               # Django project settings
│   ├── manage.py
│   └── requirements.txt
├── frontend/               # Vite Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   └── services/       # API services
│   ├── package.json
│   └── tailwind.config.js
└── PRD.md                  # Product Requirements Document
```

## Prerequisites

- Python 3.11+
- Node.js 18+
- MySQL 8.0+

## Setup Instructions

### 1. Database Setup

Create the MySQL database:

```sql
CREATE DATABASE gearup_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Backend Setup

```bash
cd backend

# Update .env file with your database credentials
# Edit backend/.env and set:
# - DB_PASSWORD=your_mysql_password
# - EMAIL_HOST_USER=your_email@gmail.com
# - EMAIL_HOST_PASSWORD=your_app_password

# Run migrations
python manage.py migrate

# Seed products (15 tech products)
python manage.py seed_products

# Start the backend server
python manage.py runserver
```

Backend will run at: http://localhost:8000

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies (already done)
npm install

# Start the development server
npm run dev
```

Frontend will run at: http://localhost:5173

## API Endpoints

### Customers
- `POST /api/customers/` - Create a customer
- `GET /api/customers/?email=<email>` - Get customer by email
- `GET /api/customers/<id>/` - Get customer by ID

### Products
- `GET /api/products/` - List all products
- `GET /api/products/<id>/` - Get product details

### Cart
- `POST /api/cart/` - Add item to cart
- `GET /api/cart/?customer_id=<id>` - Get cart items
- `PUT /api/cart/<id>/` - Update cart item quantity
- `DELETE /api/cart/<id>/` - Remove item from cart

### Orders
- `POST /api/orders/` - Create order from cart
- `GET /api/orders/?customer_id=<id>` - Get customer orders
- `GET /api/orders/<id>/` - Get order details

## Features

- ✅ Customer registration and login by email
- ✅ Product catalog with 15 seeded tech products
- ✅ Shopping cart with full CRUD operations
- ✅ Order placement with delivery details
- ✅ Email confirmation after checkout
- ✅ Responsive UI with Tailwind CSS
- ✅ REST API with proper HTTP status codes

## Tech Stack

- **Backend:** Django 4.2, Django REST Framework
- **Frontend:** Vite, Tailwind CSS, Vanilla JavaScript
- **Database:** MySQL
- **Email:** Django SMTP
