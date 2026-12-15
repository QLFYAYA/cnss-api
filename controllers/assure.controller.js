const { Assure, Dossier } = require('../models');
const httpError = require('../utils/httpError');

exports.creer = async (req, res) => {
  const { immatriculation, nom, prenom, droitsOuverts } = req.body;
  if (!immatriculation || !nom || !prenom) {
    throw httpError(400, 'immatriculation, nom et prenom sont obligatoires');
  }

  const existant = await Assure.findOne({ where: { immatriculation } });
  if (existant) throw httpError(409, 'Immatriculation déjà existante');

  const assure = await Assure.create({ immatriculation, nom, prenom, droitsOuverts });
  res.status(201).json(assure);
};

exports.lister = async (req, res) => {
  const assures = await Assure.findAll({ order: [['nom', 'ASC']] });
  res.json(assures);
};

exports.detail = async (req, res) => {
  const assure = await Assure.findByPk(req.params.id, {
    include: [{ model: Dossier, attributes: ['id', 'numero', 'statut'] }],
  });
  if (!assure) throw httpError(404, 'Assuré introuvable');
  res.json(assure);
};

exports.modifier = async (req, res) => {
  const assure = await Assure.findByPk(req.params.id);
  if (!assure) throw httpError(404, 'Assuré introuvable');

  const { immatriculation, nom, prenom, droitsOuverts } = req.body;
  const champs = Object.fromEntries(
    Object.entries({ immatriculation, nom, prenom, droitsOuverts })
      .filter(([, valeur]) => valeur !== undefined)
  );

  await assure.update(champs);
  res.json(assure);
};
