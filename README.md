# Paper & Petals

A full-stack stationery e-commerce website built as a Web Engineering course project.

## Project Overview

Paper & Petals is an online stationery store where customers can browse stationery products, add items to their shopping cart, and place orders through a checkout form.

The application uses React for the frontend, Node.js and Express for the backend, and PostgreSQL for database storage.

## Technologies Used

### Frontend
- React 19
- JavaScript
- HTML and CSS
- React Router DOM
- Redux Toolkit
- Vite

### Backend
- Node.js
- Express.js
- REST API
- PostgreSQL
- Neon Database
- pg (Node.js PostgreSQL client)

## Main Features

- Display stationery products from the database.
- Browse individual product details.
- Add products to the shopping cart.
- Increase and decrease product quantities.
- Remove products from the cart.
- Calculate subtotal, delivery fee, and total.
- Validate customer information during checkout.
- Place orders through the backend API.
- Store customer orders and order items in PostgreSQL.
- Automatically update product stock after successful orders.
- Display order confirmation with an order reference.
- Handle loading and error states when fetching products.

## Project Structure

```text
paper-and-petals/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   └── .env
│
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── redux/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── package.json
└── README.md
```

## Database

The project uses PostgreSQL through Neon.

Three main database tables are used:

1. **products** – Stores stationery product information, prices, images, descriptions, and stock.
2. **orders** – Stores customer information, order totals, delivery fees, and order status.
3. **order_items** – Stores the products and quantities associated with each order.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve one product |
| POST | `/api/orders` | Create a new order |
| GET | `/api/orders` | Retrieve saved orders |
| GET | `/api/test-db` | Test database connection |

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd paper-and-petals
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure frontend environment

Create a `.env` file in the main project folder:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Install backend dependencies

```bash
cd backend
npm install
```

### 5. Configure backend environment

Create `backend/.env`:

```env
PORT=5000
DATABASE_URL=YOUR_NEON_DATABASE_CONNECTION_STRING
```

### 6. Start the backend

Inside the backend folder:

```bash
npm run dev
```

### 7. Start the frontend

Open another terminal in the main project folder:

```bash
npm run dev
```

The frontend will run at:

`http://localhost:5173`

The backend will run at:

`http://localhost:5000`

## Order Calculation

- Delivery fee: PKR 200
- Free delivery on orders of PKR 2,000 or above.
- Product prices and order totals are calculated by the backend using database information.

## Academic Project

**Project Name:** Paper & Petals  
**Course:** Web Engineering  
**Project Type:** Full-Stack E-Commerce Application
