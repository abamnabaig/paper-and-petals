
const pool = require("../config/db");

// Get all products
const getProducts = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM products ORDER BY id ASC"
        );

        const products = result.rows.map(product => ({
            ...product,
            price: Number(product.price)
        }));

        res.status(200).json(products);

    } catch (error) {
        console.error("Error fetching products:", error.message);

        res.status(500).json({
            message: "Unable to fetch products."
        });
    }
};

// Get one product by ID
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                message: "Invalid product ID."
            });
        }

        const result = await pool.query(
            "SELECT * FROM products WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Product not found."
            });
        }

        const product = {
            ...result.rows[0],
            price: Number(result.rows[0].price)
        };

        res.status(200).json(product);

    } catch (error) {
        console.error("Error fetching product:", error.message);

        res.status(500).json({
            message: "Unable to fetch product."
        });
    }
};

module.exports = {
    getProducts,
    getProductById
};
