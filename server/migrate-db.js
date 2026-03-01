require('dotenv').config();
const { MongoClient } = require('mongodb');

// The local database you've been working on
const localUri = process.env.MONGO_URI || "mongodb://localhost:27017/shoekart";

// The new Atlas cluster string you provided (added "shoekart" to the end as the database name)
const remoteUri = "mongodb+srv://sumitlohar7415_db:mok1Oc9vcnnECtpW@cluster0.ghzejwg.mongodb.net/shoekart";

async function copyData() {
    let localClient, remoteClient;

    try {
        console.log("Connecting to databases...");
        localClient = new MongoClient(localUri);
        remoteClient = new MongoClient(remoteUri);

        await localClient.connect();
        console.log("✅ Connected to local DB");

        await remoteClient.connect();
        console.log("✅ Connected to remote Atlas DB");

        const localDb = localClient.db();
        const remoteDb = remoteClient.db("shoekart");

        // The collections we need to copy over
        const collections = ['users', 'products', 'categories', 'brands', 'orders'];

        for (let collectionName of collections) {
            console.log(`\nCopying collection: ${collectionName}...`);
            const localCol = localDb.collection(collectionName);
            const remoteCol = remoteDb.collection(collectionName);

            // Grab all documents from the local collection
            const docs = await localCol.find({}).toArray();
            if (docs.length > 0) {
                // Clear remote collection to prevent duplicates if running multiple times
                await remoteCol.deleteMany({});

                // Insert exact documents into remote Atlas cluster
                await remoteCol.insertMany(docs);
                console.log(`  -> Successfully transferred ${docs.length} records.`);
            } else {
                console.log(`  -> Skipping: No documents found in local ${collectionName}.`);
            }
        }

        console.log("\n🚀 Database migration complete!");
    } catch (error) {
        console.error("\n❌ Migration failed:", error);
    } finally {
        if (localClient) await localClient.close();
        if (remoteClient) await remoteClient.close();
    }
}

copyData();
