import express from 'express';
import cors from 'cors';
import supplierRoutes from './routes/suppliers.js';
import orderDetailsRoutes from './routes/orderDetails.js';
import orderRoutes from './routes/orders.js';
import productRoutes from './routes/products.js';

const app = express();
const port = 3000;

// אפשר גישה מכל הדומיינים (לא מומלץ לייצור)
app.use(cors());

// או, אפשר גישה מדומיינים ספציפיים בלבד:
// const corsOptions = {
//   origin: ['http://your-client-domain.com', 'http://another-allowed-domain.com']
// };
// app.use(cors(corsOptions));

app.use(express.json());

app.use('/suppliers', supplierRoutes);
app.use('/orderDetails', orderDetailsRoutes);
app.use('/orders', orderRoutes);
app.use('/products', productRoutes);

app.get("/", (req, res) => {
    res.send("hello express");
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});