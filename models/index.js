const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const STATUTS = [
  'DEPOSE', 'COMPLEMENT_REQUIS', 'REJETE', 'EN_CONTROLE_MEDICAL',
  'VALIDE', 'LIQUIDE', 'REMBOURSE',
];

const Assure = sequelize.define('Assure', {
  immatriculation: { type: DataTypes.STRING(30), allowNull: false, unique: true },
  nom: { type: DataTypes.STRING(100), allowNull: false },
  prenom: { type: DataTypes.STRING(100), allowNull: false },
  droitsOuverts: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
}, { tableName: 'assures' });

const Dossier = sequelize.define('Dossier', {
  numero: { type: DataTypes.STRING(30), allowNull: false, unique: true },
  dateDepot: { type: DataTypes.DATEONLY, allowNull: false },
  statut: { type: DataTypes.ENUM(...STATUTS), allowNull: false, defaultValue: 'DEPOSE' },
  controleMedicalRequis: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  avisMedical: { type: DataTypes.ENUM('FAVORABLE', 'DEFAVORABLE'), allowNull: true },
  motif: { type: DataTypes.STRING(255), allowNull: true },
  montantLiquidation: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
}, { tableName: 'dossiers' });

const Justificatif = sequelize.define('Justificatif', {
  type: { type: DataTypes.ENUM('FEUILLE_SOINS', 'FACTURE', 'ORDONNANCE'), allowNull: false },
  reference: { type: DataTypes.STRING(60), allowNull: false },
}, { tableName: 'justificatifs' });

const Prestation = sequelize.define('Prestation', {
  code: { type: DataTypes.ENUM('CONSULT', 'ANALYSES', 'MEDICAMENT'), allowNull: false },
  libelle: { type: DataTypes.STRING(100), allowNull: true },
  montantPaye: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
}, { tableName: 'prestations' });

const Remboursement = sequelize.define('Remboursement', {
  montant: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  reference: { type: DataTypes.STRING(60), allowNull: false, unique: true },
  dateRemboursement: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
}, { tableName: 'remboursements' });

const Notification = sequelize.define('Notification', {
  message: { type: DataTypes.TEXT, allowNull: false },
  dateNotification: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
}, { tableName: 'notifications' });

// Assure 1-N Dossier
Assure.hasMany(Dossier, { foreignKey: { name: 'assureId', allowNull: false } });
Dossier.belongsTo(Assure, { foreignKey: 'assureId' });

// Dossier 1-N Justificatif, Prestation, Notification
Dossier.hasMany(Justificatif, { foreignKey: { name: 'dossierId', allowNull: false }, onDelete: 'CASCADE' });
Justificatif.belongsTo(Dossier, { foreignKey: 'dossierId' });

Dossier.hasMany(Prestation, { foreignKey: { name: 'dossierId', allowNull: false }, onDelete: 'CASCADE' });
Prestation.belongsTo(Dossier, { foreignKey: 'dossierId' });

Dossier.hasMany(Notification, { foreignKey: { name: 'dossierId', allowNull: false }, onDelete: 'CASCADE' });
Notification.belongsTo(Dossier, { foreignKey: 'dossierId' });

// Dossier 1-0..1 Remboursement (dossierId unique)
Dossier.hasOne(Remboursement, { foreignKey: { name: 'dossierId', unique: true } });
Remboursement.belongsTo(Dossier, { foreignKey: 'dossierId' });

module.exports = {
  sequelize,
  STATUTS,
  Assure,
  Dossier,
  Justificatif,
  Prestation,
  Remboursement,
  Notification,
};
