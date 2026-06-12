const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth.routes');
const coursRoutes = require('./routes/cours.routes');
const horaireRoutes = require('./routes/horaire.routes');
const noteRoutes = require('./routes/note.routes');
const paiementRoutes = require('./routes/paiement.routes');
const tutoratRoutes = require('./routes/tutorat.routes');
const annonceRoutes = require('./routes/annonce.routes');
const notificationRoutes = require('./routes/notification.routes');

app.use('/api/auth', authRoutes);
app.use('/api/cours', coursRoutes);
app.use('/api/horaires', horaireRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/paiements', paiementRoutes);
app.use('/api/tutorat', tutoratRoutes);
app.use('/api/annonces', annonceRoutes);
app.use('/api/notifications', notificationRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'API Don Bosco Hub - Version JSON' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});