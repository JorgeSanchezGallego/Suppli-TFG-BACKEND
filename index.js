const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const cors = require('cors');
const PORT = process.env.PORT || 3000;
const { connectDB } = require('./src/config/db');
const { conectarCloudinary } = require('./src/config/cloudinary');
const pedidosRoutes = require('./src/routes/pedidos.routes');
const baresRoutes = require('./src/routes/bares.routes');
const usuariosRoutes = require('./src/routes/usuarios.routes');
const productosRoutes = require('./src/routes/productos.routes');
const proveedoresRoutes = require('./src/routes/proveedores.routes');




/**
 * Orígenes desde los que el navegador puede llamar a la API: el frontend desplegado en Vercel
 * y los servidores locales de Vite. Se pueden sustituir con la variable `CORS_ORIGINS`
 * (lista separada por comas). Las peticiones sin cabecera `Origin` (Insomnia, curl,
 * otros servidores) no pasan por CORS y se siguen aceptando.
 */
const ORIGENES_POR_DEFECTO = [
    'https://suppli-app.vercel.app',
    'http://localhost:5173',
    'http://localhost:4173'
];
const origenesPermitidos = process.env.CORS_ORIGINS
    ? process.env.CORS_ORIGINS.split(',').map((origen) => origen.trim()).filter(Boolean)
    : ORIGENES_POR_DEFECTO;

app.use(express.json());
app.use(cors({
    origin: (origen, callback) => callback(null, !origen || origenesPermitidos.includes(origen))
}));

connectDB();
conectarCloudinary();

app.use('/api/pedidos', pedidosRoutes);
app.use('/api/bares', baresRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/productos', productosRoutes);
app.use('/api/proveedores', proveedoresRoutes);

app.use((req, res, next) => {
    return res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en: http://localhost:${PORT}`);
});