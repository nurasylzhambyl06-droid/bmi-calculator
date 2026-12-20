const path = require('node:path');
const { readFile } = require('node:fs/promises');
const { isPositiveNumber, calculateBMI, getCategory } = require('../models/bmiModel');

async function showForm(req, res) {
    const html = await readFile(path.join(__dirname, '..', 'views', 'index.html'), 'utf8');
    res.type('html').send(html);
}

function calculate(req, res) {
    const { weight, height, heightUnit = 'm' } = req.body || {};

    if (heightUnit !== 'm' && heightUnit !== 'cm') {
        return res.status(400).json({ error: 'Choose meters (m) or centimeters (cm) for height.' });
    }

    if (!isPositiveNumber(weight) || !isPositiveNumber(height)) {
        return res.status(400).json({
            error: 'Enter a positive weight in kilograms and a positive height.'
        });
    }

    let heightInMeters = Number(height);
    if (heightUnit === 'cm') {
        heightInMeters /= 100;
    }

    if (heightInMeters < 0.3 || heightInMeters > 3) {
        return res.status(400).json({ error: 'Height must be between 0.3 and 3 meters (30 and 300 centimeters). Check the selected height unit.' });
    }

    const bmi = calculateBMI(Number(weight), heightInMeters);
    if (!Number.isFinite(bmi) || bmi <= 0) {
        return res.status(400).json({ error: 'These measurements are outside the supported range.' });
    }

    const category = getCategory(bmi);
    res.json({ bmi: Number(bmi.toFixed(2)), category });
}

module.exports = { showForm, calculate };
