require('dotenv').config({ path: './server/.env' });
const mongoose = require('mongoose');

async function test() {
    await mongoose.connect(process.env.MONGO_URI);
    const products = mongoose.connection.collection('products');
    const docs = await products.find({}, { projection: { sku: 1, slug: 1, isActive: 1, name: 1 } }).limit(5).toArray();
    console.log(docs);
    mongoose.disconnect();
}
test();
