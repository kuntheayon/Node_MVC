// Mock product data (model deleted)
let products = [
    { id: 1, name: 'Product 1', price: 100, description: 'Description 1' },
    { id: 2, name: 'Product 2', price: 200, description: 'Description 2' }
];

exports.index = (req, res) => {
    res.json(products);
};

exports.show = (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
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

    const product = {
        id: Math.max(...products.map(p => p.id), 0) + 1,
        name,
        price: Number(price),
        description: description || '',
    };
    products.push(product);
    res.status(201).json(product);
};

exports.update = (req, res) => {
    const { name, price, description } = req.body;
    const product = products.find(p => p.id === parseInt(req.params.id));

    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }

    if (name) product.name = name;
    if (price !== undefined) product.price = Number(price);
    if (description) product.description = description;

    res.json(product);
};

exports.destroy = (req, res) => {
    const index = products.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({ error: 'Product not found' });
    }
    const product = products.splice(index, 1)[0];
    res.json({ message: 'Product deleted', product });
};
