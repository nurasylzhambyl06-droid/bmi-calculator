function isPositiveNumber(value) {
    if (typeof value !== 'number' && typeof value !== 'string') {
        return false;
    }

    const number = Number(value);
    return Number.isFinite(number) && number > 0;
}

function calculateBMI(weight, height) {
    return weight / (height * height);
}

function getCategory(bmi) {
    if (bmi < 18.5) {
        return 'Underweight';
    }
    if (bmi < 25) {
        return 'Normal weight';
    }
    if (bmi < 30) {
        return 'Overweight';
    }
    return 'Obese';
}

module.exports = { isPositiveNumber, calculateBMI, getCategory };
