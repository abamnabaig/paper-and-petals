
const pool = require("../config/db");

// CREATE A NEW ORDER
const createOrder = async (req, res) => {
    const client = await pool.connect();
    let transactionStarted = false;

    try {
        const { customer, items } = req.body;

        // Validate customer details
        if (
            !customer ||
            !customer.name?.trim() ||
            !customer.email?.trim() ||
            !customer.address?.trim()
        ) {
            return res.status(400).json({
                message: "Please provide all customer details."
            });
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(customer.email.trim())) {
            return res.status(400).json({
                message: "Please provide a valid email address."
            });
        }

        // Validate cart
        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Your cart is empty."
            });
        }

        // Validate product IDs and quantities
        for (const item of items) {
            if (
                !Number.isInteger(Number(item.id)) ||
                Number(item.id) <= 0 ||
                !Number.isInteger(Number(item.quantity)) ||
                Number(item.quantity) <= 0
            ) {
                return res.status(400).json({
                    message: "Invalid product or quantity."
                });
            }
        }

        // Start database transaction
        await client.query("BEGIN");
        transactionStarted = true;

        const productIds = items.map(item => Number(item.id));

        // Get actual products from database
        const productResult = await client.query(
            `SELECT id, name, price, image, stock
             FROM products
             WHERE id = ANY($1::int[])
             FOR UPDATE`,
            [productIds]
        );

        if (productResult.rows.length !== new Set(productIds).size) {
            throw new Error("One or more products were not found.");
        }

        let subtotal = 0;

        const orderItems = items.map(item => {
            const product = productResult.rows.find(
                p => p.id === Number(item.id)
            );

            if (product.stock < Number(item.quantity)) {
                throw new Error(`Insufficient stock for ${product.name}.`);
            }

            const price = Number(product.price);

            subtotal += price * Number(item.quantity);

            return {
                id: product.id,
                name: product.name,
                price,
                image: product.image,
                quantity: Number(item.quantity)
            };
        });

        // Calculate delivery fee
        const deliveryFee = subtotal >= 2000 ? 0 : 200;
        const total = subtotal + deliveryFee;

        // Insert order into orders table
        const orderResult = await client.query(
            `INSERT INTO orders
             (customer_name, email, address, subtotal, delivery_fee, total)
             VALUES ($1, $2, $3, $4, $5, $6)
             RETURNING *`,
            [
                customer.name.trim(),
                customer.email.trim(),
                customer.address.trim(),
                subtotal,
                deliveryFee,
                total
            ]
        );

        const order = orderResult.rows[0];

        // Insert order items and update stock
        for (const item of orderItems) {
            await client.query(
                `INSERT INTO order_items
                 (order_id, product_id, product_name, unit_price, quantity, image)
                 VALUES ($1, $2, $3, $4, $5, $6)`,
                [
                    order.id,
                    item.id,
                    item.name,
                    item.price,
                    item.quantity,
                    item.image
                ]
            );

            await client.query(
                `UPDATE products
                 SET stock = stock - $1
                 WHERE id = $2`,
                [item.quantity, item.id]
            );
        }

        // Save transaction
        await client.query("COMMIT");
        transactionStarted = false;

        res.status(201).json({
            message: "Order placed successfully!",
            order: {
                id: order.id,
                reference: `PP-${String(order.id).padStart(6, "0")}`,
                customer: {
                    name: order.customer_name,
                    email: order.email,
                    address: order.address
                },
                items: orderItems,
                subtotal: Number(order.subtotal),
                delivery: Number(order.delivery_fee),
                total: Number(order.total),
                status: order.status,
                createdAt: order.created_at
            }
        });

    } catch (error) {
        if (transactionStarted) {
            await client.query("ROLLBACK");
        }

        console.error("Order error:", error.message);

        res.status(400).json({
            message: error.message || "Unable to place your order."
        });

    } finally {
        client.release();
    }
};


// GET ALL SAVED ORDERS
const getOrders = async (req, res) => {
    try {
        // Fetch all orders
        const result = await pool.query(
            `SELECT *
             FROM orders
             ORDER BY created_at DESC`
        );

        const orders = [];

        // Fetch items for each order
        for (const order of result.rows) {
            const itemsResult = await pool.query(
                `SELECT *
                 FROM order_items
                 WHERE order_id = $1
                 ORDER BY id ASC`,
                [order.id]
            );

            orders.push({
                id: order.id,
                reference: `PP-${String(order.id).padStart(6, "0")}`,

                customer: {
                    name: order.customer_name,
                    email: order.email,
                    address: order.address
                },

                items: itemsResult.rows.map(item => ({
                    productId: item.product_id,
                    name: item.product_name,
                    price: Number(item.unit_price),
                    quantity: item.quantity,
                    image: item.image
                })),

                subtotal: Number(order.subtotal),
                delivery: Number(order.delivery_fee),
                total: Number(order.total),
                status: order.status,
                createdAt: order.created_at
            });
        }

        res.status(200).json({
            count: orders.length,
            orders
        });

    } catch (error) {
        console.error("Error fetching orders:", error.message);

        res.status(500).json({
            message: "Unable to fetch orders."
        });
    }
};

module.exports = {
    createOrder,
    getOrders
};
