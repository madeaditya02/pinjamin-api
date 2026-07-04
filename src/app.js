const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const authRoutes = require('./routes/authRoutes');
const publicRoutes = require('./routes/publicRoutes');
const pengajuanRoutes = require('./routes/pengajuanRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const inventarisRoutes = require('./routes/inventarisRoutes');
const kategoriRoutes = require('./routes/kategoriRoutes');
const adminRoutes = require('./routes/adminRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

const specs = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: { title: 'Pinjamin API', version: '1.0.0' },
    components: { securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } } },
    security: [{ bearerAuth: [] }],
  },
  apis: ['src/routes/*.js'],
});
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(specs));

app.use('/api', authRoutes);
app.use('/api', publicRoutes);
app.use('/api', pengajuanRoutes);
app.use('/api', dashboardRoutes);
app.use('/api', inventarisRoutes);
app.use('/api', kategoriRoutes);
app.use('/api', adminRoutes);

app.get('/health', (req, res) => res.json({ status: 'success', message: 'OK', data: null }));

app.use(errorHandler);

module.exports = app;
