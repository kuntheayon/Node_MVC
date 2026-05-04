class Product {
    static products = [
        {
            id: '1',
            name: 'Wireless Headphones',
            price: 129.99,
            description: 'Noise-cancelling headphones with rich sound.',
        },
        {
            id: '2',
            name: 'Smart Watch',
            price: 199.99,
            description: 'Fitness tracking and notifications on your wrist.',
        },
        {
            id: '3',
            name: 'Portable Speaker',
            price: 79.99,
            description: 'Bluetooth speaker with long battery life.',
        },
    ];

    static findAll() {
        return this.products;
    }

    static findById(id) {
        return this.products.find((product) => product.id === id);
    }

    static create({ name, price, description }) {
        const product = {
            id: Date.now().toString(),
            name,
            price,
            description,
        };
        this.products.push(product);
        return product;
    }

    static update(id, attrs) {
        const product = this.findById(id);
        if (!product) {
            return null;
        }

        if (attrs.name !== undefined) {
            product.name = attrs.name;
        }
        if (attrs.price !== undefined) {
            product.price = attrs.price;
        }
        if (attrs.description !== undefined) {
            product.description = attrs.description;
        }
        return product;
    }

    static delete(id) {
        const index = this.products.findIndex((product) => product.id === id);
        if (index === -1) {
            return null;
        }
        return this.products.splice(index, 1)[0];
    }
}

module.exports = Product;
