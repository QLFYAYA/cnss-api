require('dotenv').config();
const express = require('express');
const { sequelize } = require('./models');
const assureRoutes = require('./routes/assure.routes');
const dossierRoutes = require('./routes/dossier.routes');
const statistiqueRoutes = require('./routes/statistique.routes');

const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', service: 'cnss-api', date: new Date() });
});

app.use('/api/assures', assureRoutes);
app.use('/api/dossiers', dossierRoutes);
app.use('/api/statistiques', statistiqueRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route introuvable' });
});

app.use((err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message;

  if (err.name === 'SequelizeUniqueConstraintError') {
    status = 409;
    message = 'Valeur déjà existante (doublon)';
  } else if (err.name === 'SequelizeValidationError') {
    status = 400;
  }

  if (status === 500) console.error(err);
  res.status(status).json({ error: message || 'Erreur serveur' });
});

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('Connexion MySQL OK, tables synchronisées');
    app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));
  } catch (err) {
    console.error('Connexion MySQL impossible :', err.message);
    process.exit(1);
  }
}

start();
