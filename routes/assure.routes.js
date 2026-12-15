const router = require('express').Router();
const controller = require('../controllers/assure.controller');

router.post('/', controller.creer);
router.get('/', controller.lister);
router.get('/:id', controller.detail);
router.patch('/:id', controller.modifier);

module.exports = router;
