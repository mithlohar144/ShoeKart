require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');

async function test() {
    await mongoose.connect(process.env.MONGO_URI);
    const products = mongoose.connection.collection('products');
    const docs = await products.find({}, { projection: { sku: 1, slug: 1, isActive: 1, name: 1 } }).limit(5).toArray();
    fs.writeFileSync('test-db.log', JSON.stringify(docs, null, 2), 'utf8');
    mongoose.disconnect();
}
test();
