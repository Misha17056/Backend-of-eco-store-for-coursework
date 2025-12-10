require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use('/products', require('./routes/productRoutes'));
app.use('/categories', require('./routes/categoryRoutes'));
app.use('/customers', require('./routes/customerRoutes'));
app.use('/orders', require('./routes/orderRoutes'));
app.use('/users', require('./routes/userRoute'));
app.use('/auth', require('./routes/authRoutes'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/', (_req, res) => {
  res.send(
    '<h1>Eco Shop API</h1><p>See <a href="/api-docs">/api-docs</a> for Swagger UI or <a href="/health">/health</a> for status.</p>'
  );
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));