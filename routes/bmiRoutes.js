const express = require('express');
const { showForm, calculate } = require('../controllers/bmiController');

const router = express.Router();

router.get('/', showForm);
router.post('/calculate-bmi', calculate);

module.exports = router;
