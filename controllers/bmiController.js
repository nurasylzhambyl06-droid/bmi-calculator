const path = require('node:path');
const { readFile } = require('node:fs/promises');
const { isPositiveNumber, calculateBMI, getCategory } = require('../models/bmiModel');

async function showForm(req, res) {
    const html = await readFile(path.join(__dirname, '..', 'views', 'index.html'), 'utf8');
    res.type('html').send(html);
}

function calculate(req, res) {
    const { weight, height } = req.body || {};

    if (!isPositiveNumber(weight) || !isPositiveNumber(height)) {
        return res.status(400).json({
            error: 'Enter a positive weight in kilograms and a positive height in meters.'
        });
    }

    const bmi = calculateBMI(Number(weight), Number(height));
    if (!Number.isFinite(bmi) || bmi <= 0) {
        return res.status(400).json({ error: 'These measurements are outside the supported range.' });
    }

    const category = getCategory(bmi);
    res.json({ bmi: Number(bmi.toFixed(2)), category });
}

module.exports = { showForm, calculate };
