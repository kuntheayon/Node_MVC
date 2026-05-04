const Product = require('../models/product');

exports.index = (req, res) => {
    const products = Product.findAll();
    res.json(products);
};

exports.show = (req, res) => {
    const product = Product.findById(req.params.id);
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
};

exports.create = (req, res) => {
    const { name, price, description } = req.body;
    if (!name || price == null) {
        return res.status(400).json({ error: 'Name and price are required' });
    }

    const product = Product.create({
        name,
        price: Number(price),
        description: description || '',
    });

    res.status(201).json(product);
};

exports.update = (req, res) => {
    const { name, price, description } = req.body;
    const product = Product.update(req.params.id, {
        name,
        price: price !== undefined ? Number(price) : undefined,
        description,
    });

    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
};

exports.destroy = (req, res) => {
    const product = Product.delete(req.params.id);
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product deleted', product });
};
