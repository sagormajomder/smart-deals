import express from 'express';
import { MongoClient, ObjectId, ServerApiVersion } from 'mongodb';

const app = express();
const port = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.send('<h1>Hello</h1>');
});

const uri = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASS}@cluster0.qpprkks.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();

    // Database & collection
    const productDB = client.db('smartDB');
    const productCollection = productDB.collection('products');

    // get recent products
    app.get('/recent-products', async (req, res) => {
      const recentProducts = await productCollection
        .find()
        .sort({ created_at: -1 })
        .limit(6)
        .toArray();

      res.status(200).json({
        length: recentProducts.length,
        recentProducts,
      });
    });

    // get all Product or by email
    app.get('/products', async (req, res) => {
      const query = req.query;
      let products;

      if (query.email) {
        products = await productCollection
          .find({ email: query.email })
          .toArray();
      } else {
        products = await productCollection.find().toArray();
      }

      res.status(200).json({
        length: products.length,
        products,
      });
    });

    // get single product
    app.get('/products/:id', async (req, res) => {
      const product = await productCollection.findOne({
        _id: new ObjectId(req.params.id),
      });
      res.status(200).json(product);
    });
  } catch (error) {}
}

run().catch(console.dir);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
