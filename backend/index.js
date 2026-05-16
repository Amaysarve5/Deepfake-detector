const express = require('express');
const cors = require('cors');
const AuthRouter = require('./Routers/AuthRouter.js');
const productRouter = require('./Routers/ProductRouter.js');
const DeepfakeRouter = require('./Routers/DeepfakeRouter.js');

console.log('DeepfakeRouter loaded:', typeof DeepfakeRouter);

require('dotenv').config();

if (!process.env.JWT_SECRET) {
    console.error('FATAL: JWT_SECRET is not defined in backend/.env');
    process.exit(1);
}

require('./Models/db.js');

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(express.json()); // only this is needed
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`, req.body);
    next();
});
app.use(cors());

// Routes
app.get('/', (req, res) => res.send('API is running'));
app.get('/ping', (req, res) => res.send('pong'));

app.use('/auth', AuthRouter);
app.use('/products', productRouter);
app.use('/api/deepfake', (req, res, next) => {
    console.log('Deepfake route accessed:', req.method, req.path);
    next();
}, DeepfakeRouter);

// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
