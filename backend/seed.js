
require("dotenv").config();

const pool = require("./config/db");

const products = [
    {
        id: 1,
        name: "Pastel Dream Notebook",
        category: "Notebooks",
        price: 650,
        image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600"
    },
    {
        id: 2,
        name: "Blush Pink Journal",
        category: "Notebooks",
        price: 850,
        image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600"
    },
    {
        id: 3,
        name: "Aesthetic Washi Tape Set",
        category: "Accessories",
        price: 350,
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600"
    },
    {
        id: 4,
        name: "Cute Pink Pen Set",
        category: "Pens",
        price: 450,
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600"
    },
    {
        id: 5,
        name: "Daily Planner",
        category: "Notebooks",
        price: 950,
        image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600"
    },
    {
        id: 6,
        name: "Pastel Highlighter Set",
        category: "Pens",
        price: 550,
        image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600"
    },
    {
        id: 7,
        name: "Scrapbook Essentials",
        category: "Accessories",
        price: 700,
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600"
    },
    {
        id: 8,
        name: "Floral Sticky Notes",
        category: "Accessories",
        price: 250,
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600"
    },
    {
        id: 9,
        name: "Study Notes Notebook",
        category: "Notebooks",
        price: 500,
        image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600"
    },
    {
        id: 10,
        name: "Classic Black Gel Pens",
        category: "Pens",
        price: 300,
        image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600"
    },
    {
        id: 11,
        name: "Creative Art Supplies",
        category: "Accessories",
        price: 1100,
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600"
    },
    {
        id: 12,
        name: "Minimalist Study Planner",
        category: "Notebooks",
        price: 750,
        image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600"
    }
];

async function seedProducts() {
    try {
        for (const product of products) {
            await pool.query(
                `INSERT INTO products (id, name, category, price, image)
                 VALUES ($1, $2, $3, $4, $5)
                 ON CONFLICT (id)
                 DO UPDATE SET
                    name = EXCLUDED.name,
                    category = EXCLUDED.category,
                    price = EXCLUDED.price,
                    image = EXCLUDED.image`,
                [
                    product.id,
                    product.name,
                    product.category,
                    product.price,
                    product.image
                ]
            );
        }

        await pool.query(`
            SELECT setval(
                'products_id_seq',
                COALESCE((SELECT MAX(id) FROM products), 1)
            )
        `);

        console.log("12 products added successfully!");

    } catch (error) {
        console.error("Error adding products:", error.message);
    } finally {
        await pool.end();
    }
}

seedProducts();
