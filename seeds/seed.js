require('dotenv').config();
const { sequelize, Assure } = require('../models');

(async () => {
  try {
    await sequelize.sync();
    await Assure.bulkCreate([
      { immatriculation: 'CNSS-0001', nom: 'Alaoui', prenom: 'Sara', droitsOuverts: true },
      { immatriculation: 'CNSS-0002', nom: 'Benali', prenom: 'Youssef', droitsOuverts: true },
      { immatriculation: 'CNSS-0003', nom: 'Tazi', prenom: 'Karim', droitsOuverts: false },
    ], { ignoreDuplicates: true });
    console.log('Trois assurés fictifs insérés');
  } finally {
    await sequelize.close();
  }
})();
